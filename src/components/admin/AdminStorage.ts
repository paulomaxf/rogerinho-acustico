/** Admin Storage Utilities - Supabase + localStorage fallback */

import type { SiteData, AdminUser } from './AdminTypes';
import { DEFAULT_SITE_DATA } from './DefaultSiteData';
import { STORAGE_KEYS, DEFAULT_ADMIN_USER, SESSION_DURATION } from './AdminTypes';
import { getSupabaseClient, isSupabaseConfigured, SUPABASE_CONFIG, uploadMedia, deleteMedia } from '../../lib/supabase';

// Site Data Operations
export async function getSiteData(): Promise<SiteData> {
  // Try Supabase first if configured
  if (isSupabaseConfigured) {
    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        // Use type assertion to avoid complex generic type issues without schema
        const client = supabase as unknown as {
          from: (table: string) => {
            select: (columns: string) => {
              eq: (col: string, val: string) => {
                single: () => Promise<{ data: { data: SiteData } | null; error: Error | null }>;
              };
            };
          };
        };

        const { data, error } = await client
          .from(SUPABASE_CONFIG.TABLE_NAME)
          .select('data')
          .eq('id', SUPABASE_CONFIG.RECORD_ID)
          .single();

        if (!error && data?.data) {
          // Merge with defaults to ensure all fields exist
          const merged = deepMerge(
            DEFAULT_SITE_DATA as unknown as Record<string, unknown>,
            data.data as unknown as Record<string, unknown>
          ) as unknown as SiteData;

          // Also cache in localStorage for offline/fallback
          localStorage.setItem(STORAGE_KEYS.SITE_DATA, JSON.stringify(merged));
          return merged;
        }
      }
    } catch (error) {
      console.warn('Supabase getSiteData failed, falling back to localStorage:', error);
    }
  }

  // Fallback to localStorage
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SITE_DATA);
    if (stored) {
      const parsed = JSON.parse(stored);
      return deepMerge(DEFAULT_SITE_DATA as unknown as Record<string, unknown>, parsed as Record<string, unknown>) as unknown as SiteData;
    }
  } catch (error) {
    console.error('Error loading site data from localStorage:', error);
  }
  return DEFAULT_SITE_DATA;
}

// Synchronous version for immediate access (uses cached localStorage)
export function getSiteDataSync(): SiteData {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SITE_DATA);
    if (stored) {
      const parsed = JSON.parse(stored);
      return deepMerge(DEFAULT_SITE_DATA as unknown as Record<string, unknown>, parsed as Record<string, unknown>) as unknown as SiteData;
    }
  } catch (error) {
    console.error('Error loading site data from localStorage:', error);
  }
  return DEFAULT_SITE_DATA;
}

export async function setSiteData(data: SiteData): Promise<void> {
  const dataWithTimestamp = {
    ...data,
    updatedAt: new Date().toISOString(),
  };

  // Always save to localStorage immediately for responsiveness
  try {
    localStorage.setItem(STORAGE_KEYS.SITE_DATA, JSON.stringify(dataWithTimestamp));
    window.dispatchEvent(new CustomEvent('site-data-updated', { detail: dataWithTimestamp }));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }

  // Also save to Supabase if configured (async, non-blocking)
  if (isSupabaseConfigured) {
    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        // Use type assertion to avoid complex generic type issues without schema
        const client = supabase as unknown as {
          from: (table: string) => {
            upsert: (row: { id: string; data: SiteData; updated_at: string }, options?: { onConflict: string }) => Promise<{ error: Error | null }>;
          };
        };

        const { error } = await client
          .from(SUPABASE_CONFIG.TABLE_NAME)
          .upsert({
            id: SUPABASE_CONFIG.RECORD_ID,
            data: dataWithTimestamp,
            updated_at: new Date().toISOString(),
          }, {
            onConflict: 'id',
          });

        if (error) {
          console.warn('Supabase setSiteData failed:', error);
        } else {
          console.log('Data synced to Supabase');
        }
      }
    } catch (error) {
      console.warn('Supabase setSiteData error:', error);
    }
  }
}

export async function resetSiteData(): Promise<SiteData> {
  // Reset in localStorage
  localStorage.setItem(STORAGE_KEYS.SITE_DATA, JSON.stringify(DEFAULT_SITE_DATA));
  window.dispatchEvent(new CustomEvent('site-data-updated', { detail: DEFAULT_SITE_DATA }));

  // Reset in Supabase if configured
  if (isSupabaseConfigured) {
    try {
      const supabase = getSupabaseClient();
      if (supabase) {
        const client = supabase as unknown as {
          from: (table: string) => {
            upsert: (row: { id: string; data: SiteData; updated_at: string }, options?: { onConflict: string }) => Promise<{ error: Error | null }>;
          };
        };

        const { error } = await client
          .from(SUPABASE_CONFIG.TABLE_NAME)
          .upsert({
            id: SUPABASE_CONFIG.RECORD_ID,
            data: DEFAULT_SITE_DATA,
            updated_at: new Date().toISOString(),
          }, {
            onConflict: 'id',
          });

        if (error) {
          console.warn('Supabase resetSiteData failed:', error);
        }
      }
    } catch (error) {
      console.warn('Supabase resetSiteData error:', error);
    }
  }

  return DEFAULT_SITE_DATA;
}

// Deep merge utility
function deepMerge(target: Record<string, unknown>, source: Record<string, unknown>): Record<string, unknown> {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    const sourceValue = source[key];
    const targetValue = target[key];

    if (
      sourceValue !== null &&
      typeof sourceValue === 'object' &&
      !Array.isArray(sourceValue) &&
      targetValue !== null &&
      typeof targetValue === 'object' &&
      !Array.isArray(targetValue)
    ) {
      result[key] = deepMerge(
        targetValue as Record<string, unknown>,
        sourceValue as Record<string, unknown>
      );
    } else if (sourceValue !== undefined) {
      result[key] = sourceValue;
    }
  }
  return result;
}

// Export/Import
export function exportSiteData(): string {
  const data = getSiteDataSync();
  return JSON.stringify(data, null, 2);
}

export function importSiteData(json: string): SiteData {
  try {
    const parsed = JSON.parse(json);
    if (!parsed.hero || !parsed.about || !parsed.repertoire) {
      throw new Error('Estrutura de dados inválida');
    }
    const merged = deepMerge(DEFAULT_SITE_DATA as unknown as Record<string, unknown>, parsed as Record<string, unknown>) as unknown as SiteData;
    // Note: import is sync, but we trigger async save to Supabase
    setSiteData(merged);
    return merged;
  } catch (error) {
    console.error('Import error:', error);
    throw new Error('Arquivo JSON inválido ou corrompido');
  }
}

export function downloadSiteData(): void {
  const json = exportSiteData();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rogerinho-show-data-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Media upload to Supabase bucket
export async function uploadMediaFile(file: File, folder: 'hero' | 'gallery' | 'about' | 'repertoire' | 'events'): Promise<string> {
  if (!isSupabaseConfigured) {
    // Fallback: convert to base64 data URL
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.readAsDataURL(file);
    });
  }

  const timestamp = Date.now();
  const ext = file.name.split('.').pop() || 'jpg';
  const path = `${folder}/${timestamp}.${ext}`;

  const { url, error } = await uploadMedia(file, path);
  if (error) {
    console.warn('Supabase upload failed, using base64 fallback:', error);
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.readAsDataURL(file);
    });
  }
  return url!;
}

export async function deleteMediaFile(url: string): Promise<void> {
  if (!isSupabaseConfigured || !url.startsWith('http')) return;

  try {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    // Extract path from public URL
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split('/');
    const bucketIndex = pathParts.findIndex(p => p === SUPABASE_CONFIG.BUCKET_NAME);
    if (bucketIndex !== -1 && bucketIndex < pathParts.length - 1) {
      const path = pathParts.slice(bucketIndex + 1).join('/');
      await deleteMedia(path);
    }
  } catch (error) {
    console.warn('Failed to delete media from Supabase:', error);
  }
}

// Admin Auth Operations (keep localStorage only for auth)
export interface AdminSession {
  username: string;
  loginTime: number;
  expiresAt: number;
}

export function createAdminSession(username: string): AdminSession {
  const now = Date.now();
  const session: AdminSession = {
    username,
    loginTime: now,
    expiresAt: now + SESSION_DURATION,
  };
  localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(session));
  return session;
}

export function getAdminSession(): AdminSession | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);
    if (stored) {
      const session = JSON.parse(stored);
      if (session.expiresAt > Date.now()) {
        return session;
      } else {
        clearAdminSession();
      }
    }
  } catch {
    // Invalid session data
  }
  return null;
}

export function clearAdminSession(): void {
  localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const storedUser = getAdminUser();
  const user = storedUser || DEFAULT_ADMIN_USER;
  return username === user.username && password === user.passwordHash;
}

export function getAdminUser(): AdminUser | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.ADMIN_USER);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // Invalid stored user
  }
  return null;
}

export function setAdminUser(user: AdminUser): void {
  localStorage.setItem(STORAGE_KEYS.ADMIN_USER, JSON.stringify(user));
}

export function changeAdminPassword(currentPassword: string, newPassword: string): boolean {
  const user = getAdminUser() || DEFAULT_ADMIN_USER;
  if (currentPassword !== user.passwordHash) {
    return false;
  }
  setAdminUser({ ...user, passwordHash: newPassword });
  return true;
}

// Utility to copy to clipboard
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      document.body.removeChild(textarea);
      return true;
    } catch {
      document.body.removeChild(textarea);
      return false;
    }
  }
}

// Sync status helper
export function getSyncStatus(): { supabase: boolean; localStorage: boolean } {
  return {
    supabase: isSupabaseConfigured,
    localStorage: true,
  };
}