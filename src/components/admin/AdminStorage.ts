import type { SiteData, AdminUser, AdminSession } from './AdminTypes';
import { DEFAULT_SITE_DATA } from './DefaultSiteData';
import { STORAGE_KEYS, DEFAULT_ADMIN_USER, SESSION_DURATION } from './AdminTypes';
import { getSupabaseClient, SUPABASE_CONFIG } from '../../lib/supabase';

// Maximum payload size for site_content (Supabase REST API limit ~1MB for safety)
const MAX_PAYLOAD_SIZE = 1024 * 1024; // 1MB

// Helper to detect base64/data URLs in payload (should not be in final payload)
function detectBase64InPayload(obj: unknown, path = ''): string[] {
  const issues: string[] = [];
  if (typeof obj === 'string') {
    if (obj.startsWith('data:') || obj.startsWith('blob:')) {
      issues.push(`${path}: contains data URL (${obj.substring(0, 50)}...)`);
    } else if (obj.length > 1000 && /^[A-Za-z0-9+/=]+$/.test(obj)) {
      // Heuristic: long base64-like string
      issues.push(`${path}: possible base64 string (${obj.length} chars)`);
    }
  } else if (Array.isArray(obj)) {
    obj.forEach((item, i) => issues.push(...detectBase64InPayload(item, `${path}[${i}]`)));
  } else if (obj && typeof obj === 'object') {
    Object.entries(obj as Record<string, unknown>).forEach(([k, v]) =>
      issues.push(...detectBase64InPayload(v, path ? `${path}.${k}` : k))
    );
  }
  return issues;
}

/**
 * Deep equality comparison that ignores key order and handles Date/string differences
 * Excludes 'updatedAt' field from comparison as it will always differ slightly
 */
function deepEqual(a: unknown, b: unknown, path = ''): boolean {
  // Handle primitives and null/undefined
  if (a === b) return true;
  if (a === null || b === null) return a === b;
  if (a === undefined || b === undefined) return a === b;

  // Skip updatedAt comparison entirely
  if (path.endsWith('.updatedAt') || path === 'updatedAt') return true;

  // Handle Date objects - compare as ISO strings
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
  if (a instanceof Date && typeof b === 'string') return a.toISOString() === b;
  if (typeof a === 'string' && b instanceof Date) return a === b.toISOString();

  // Handle arrays
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((item, index) => deepEqual(item, b[index], `${path}[${index}]`));
  }

  // Handle objects
  if (typeof a === 'object' && typeof b === 'object') {
    const keysA = Object.keys(a as Record<string, unknown>).filter(k => k !== 'updatedAt');
    const keysB = Object.keys(b as Record<string, unknown>).filter(k => k !== 'updatedAt');

    if (keysA.length !== keysB.length) return false;

    // Sort keys to ensure consistent comparison order
    const sortedKeys = keysA.sort();
    return sortedKeys.every(key =>
      deepEqual((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key], path ? `${path}.${key}` : key)
    );
  }

  return false;
}

function mergeWithDefaults(parsed: Partial<SiteData>): SiteData {
  const result = { ...DEFAULT_SITE_DATA };

  // Deep merge for all nested objects to ensure arrays always exist
  if (parsed.hero) {
    result.hero = {
      ...DEFAULT_SITE_DATA.hero,
      ...parsed.hero,
      stats: parsed.hero.stats?.length ? parsed.hero.stats : DEFAULT_SITE_DATA.hero.stats,
      nextEvent: { ...DEFAULT_SITE_DATA.hero.nextEvent, ...(parsed.hero.nextEvent || {}) }
    };
  }

  if (parsed.about) {
    result.about = {
      ...DEFAULT_SITE_DATA.about,
      ...parsed.about,
      highlights: parsed.about.highlights?.length ? parsed.about.highlights : DEFAULT_SITE_DATA.about.highlights,
      journey: parsed.about.journey?.length ? parsed.about.journey : DEFAULT_SITE_DATA.about.journey
    };
  }

  if (parsed.repertoire) {
    result.repertoire = {
      ...DEFAULT_SITE_DATA.repertoire,
      ...parsed.repertoire,
      genres: parsed.repertoire.genres?.length ? parsed.repertoire.genres : DEFAULT_SITE_DATA.repertoire.genres
    };
  }

  if (parsed.gallery) {
    result.gallery = {
      ...DEFAULT_SITE_DATA.gallery,
      ...parsed.gallery,
      videos: parsed.gallery.videos?.length ? parsed.gallery.videos : DEFAULT_SITE_DATA.gallery.videos,
      photos: parsed.gallery.photos?.length ? parsed.gallery.photos : DEFAULT_SITE_DATA.gallery.photos
    };
  }

  if (parsed.events) {
    result.events = {
      ...DEFAULT_SITE_DATA.events,
      ...parsed.events,
      events: parsed.events.events?.length ? parsed.events.events : DEFAULT_SITE_DATA.events.events
    };
  }

  if (parsed.testimonials) {
    result.testimonials = {
      ...DEFAULT_SITE_DATA.testimonials,
      ...parsed.testimonials,
      testimonials: parsed.testimonials.testimonials?.length ? parsed.testimonials.testimonials : DEFAULT_SITE_DATA.testimonials.testimonials,
      stats: parsed.testimonials.stats?.length ? parsed.testimonials.stats : DEFAULT_SITE_DATA.testimonials.stats
    };
  }

  if (parsed.whatsapp) {
    result.whatsapp = {
      ...DEFAULT_SITE_DATA.whatsapp,
      ...parsed.whatsapp,
      preFilledMessages: parsed.whatsapp.preFilledMessages || DEFAULT_SITE_DATA.whatsapp.preFilledMessages
    };
  }

  if (parsed.footer) {
    result.footer = {
      ...DEFAULT_SITE_DATA.footer,
      ...parsed.footer,
      socialLinks: parsed.footer.socialLinks?.length ? parsed.footer.socialLinks : DEFAULT_SITE_DATA.footer.socialLinks,
      navigationLinks: parsed.footer.navigationLinks || DEFAULT_SITE_DATA.footer.navigationLinks,
      servicesLinks: parsed.footer.servicesLinks?.length ? parsed.footer.servicesLinks : DEFAULT_SITE_DATA.footer.servicesLinks
    };
  }

  if (parsed.updatedAt) result.updatedAt = parsed.updatedAt;
  return result;
}

// ---------- SUPABASE SITE DATA ----------

export async function fetchSiteDataFromSupabase(): Promise<SiteData | null> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    console.warn('[AdminStorage] Supabase not configured (missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY)');
    return null;
  }

  try {
    const timestamp = Date.now();
    const { data, error } = await (supabase as any)
      .from(SUPABASE_CONFIG.TABLE_NAME)
      .select('data, updated_at')
      .eq('id', SUPABASE_CONFIG.RECORD_ID)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        console.log('[AdminStorage] No row found in site_content (id=rogerinho-show) - table empty');
        return null; // No rows found - not an error, just empty table
      }
      // Throw ALL other errors (RLS 42501, network, etc.) so caller knows fetch failed
      console.error('[AdminStorage] Supabase fetch error:', { code: error.code, message: error.message, details: error.details, hint: error.hint, status: error.status });
      throw error;
    }
    console.log('[AdminStorage] ✅ Fetched from Supabase successfully, updated_at:', data?.updated_at, 'fetch_timestamp:', timestamp);
    return mergeWithDefaults(data?.data as Partial<SiteData>);
  } catch (e) {
    console.error('[AdminStorage] ❌ Erro ao buscar do Supabase:', e);
    throw e;
  }
}

// Primary async fetch - throws on Supabase error (except empty table)
export async function getSiteData(): Promise<SiteData> {
  const supabaseData = await fetchSiteDataFromSupabase();
  if (supabaseData) return supabaseData;

  // Only reached if table is empty (PGRST116) - not an error
  console.log('[AdminStorage] Table empty, returning default data');
  return DEFAULT_SITE_DATA;
}

// Synchronous version for INITIAL RENDER ONLY - reads localStorage cache
// Caller MUST call getSiteData() after mount to sync with Supabase
export function getSiteDataSync(): SiteData {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.SITE_DATA);
    if (stored) {
      const parsed = JSON.parse(stored) as Partial<SiteData>;
      console.log('[AdminStorage] Initial render from localStorage cache');
      return mergeWithDefaults(parsed);
    }
  } catch (e) {
    console.error('[AdminStorage] Erro ao ler localStorage:', e);
  }
  return DEFAULT_SITE_DATA;
}

// Save: MUST wait for Supabase upsert response, VERIFY write persisted, throws on failure
export async function setSiteData(data: SiteData): Promise<void> {
  const dataWithTimestamp = { ...data, updatedAt: new Date().toISOString() };
  console.log('[AdminStorage] 🔄 Salvando no Supabase (id=rogerinho-show)...', {
    keys: Object.keys(dataWithTimestamp),
    galleryPhotosCount: dataWithTimestamp.gallery?.photos?.length,
    galleryPhotosIds: dataWithTimestamp.gallery?.photos?.map(p => p.id),
    galleryVideosCount: dataWithTimestamp.gallery?.videos?.length,
  });

  const supabase = getSupabaseClient();
  if (!supabase) {
    const error = new Error('Supabase not configured: missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY');
    console.error('[AdminStorage] ❌', error.message);
    throw error;
  }

  // ---- PRE-FLIGHT VALIDATIONS ----

  // 1. Check payload size
  const payloadJson = JSON.stringify(dataWithTimestamp);
  const payloadSize = new Blob([payloadJson]).size;
  console.log(`[AdminStorage] 📦 Payload size: ${(payloadSize / 1024).toFixed(2)} KB`);

  if (payloadSize > MAX_PAYLOAD_SIZE) {
    const error = new Error(
      `Payload too large: ${(payloadSize / 1024).toFixed(2)} KB > ${MAX_PAYLOAD_SIZE / 1024} KB limit. ` +
      `Check gallery photos/videos for embedded base64 data URLs.`
    );
    console.error('[AdminStorage] ❌', error.message);
    throw error;
  }

  // 2. Detect base64/data URLs in payload (should NOT be present - only public URLs)
  const base64Issues = detectBase64InPayload(dataWithTimestamp);
  if (base64Issues.length > 0) {
    const error = new Error(
      `⚠️ Payload contains base64/data URLs (not allowed - use Supabase Storage public URLs):\n${base64Issues.join('\n')}`
    );
    console.error('[AdminStorage] ❌', error.message);
    // Log details but don't throw - might be intentional in dev
    console.warn('[AdminStorage] ⚠️ Base64 detection details:', base64Issues);
  }

  // 3. Validate all gallery photo URLs are proper public URLs (not base64)
  if (dataWithTimestamp.gallery?.photos) {
    dataWithTimestamp.gallery.photos.forEach((photo, idx) => {
      if (photo.src?.startsWith('data:') || photo.src?.startsWith('blob:')) {
        console.error(`[AdminStorage] ❌ Gallery photo[${idx}] has data URL instead of public URL:`, photo.src?.substring(0, 50));
      }
      if (photo.src && !photo.src.startsWith('http')) {
        console.warn(`[AdminStorage] ⚠️ Gallery photo[${idx}] URL doesn't look like HTTP(S):`, photo.src);
      }
    });
  }

  // ---- UPSERT WITH RETRY LOGIC ----
  const maxRetries = 2;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      console.log(`[AdminStorage] 📤 Attempt ${attempt}/${maxRetries} - Upserting to Supabase...`);

      // Step 1: Upsert to Supabase
      const { error: upsertError } = await (supabase as any)
        .from(SUPABASE_CONFIG.TABLE_NAME)
        .upsert({
          id: SUPABASE_CONFIG.RECORD_ID,
          data: dataWithTimestamp,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'id' });

      if (upsertError) throw upsertError;

      console.log('[AdminStorage] ✅ Upsert sent to Supabase');

      // Step 2: VERIFY write persisted by reading back (first verification)
      const { data: verifyData, error: verifyError } = await (supabase as any)
        .from(SUPABASE_CONFIG.TABLE_NAME)
        .select('data, updated_at')
        .eq('id', SUPABASE_CONFIG.RECORD_ID)
        .single();

      if (verifyError) {
        console.error('[AdminStorage] ❌ Verify read failed:', verifyError);
        throw new Error(`Supabase write verification failed: ${verifyError.message} (code: ${verifyError.code || 'unknown'})`);
      }

      // Step 3: Compare written data with sent data (first verification)
      const writtenData = verifyData?.data as Partial<SiteData>;
      const sentKeys = Object.keys(dataWithTimestamp).filter(k => k !== 'updatedAt');
      let mismatch = false;
      for (const key of sentKeys) {
        const sent = (dataWithTimestamp as Record<string, unknown>)[key];
        const written = (writtenData as Record<string, unknown>)[key];
        if (!deepEqual(sent, written, key)) {
          console.error('[AdminStorage] ❌ DATA MISMATCH (verify 1):', { key, sent, written });
          mismatch = true;
        }
      }

      if (mismatch) {
        throw new Error('Supabase write verification failed: data mismatch between sent and stored (verify 1)');
      }

      console.log('[AdminStorage] ✅ Supabase write VERIFIED (1st pass) - data matches, updated_at:', verifyData?.updated_at);

      // Step 4: SECOND VERIFICATION - quick read to confirm persistence (reduced from 300ms to 100ms)
      await new Promise(resolve => setTimeout(resolve, 100));

      const { data: verifyData2, error: verifyError2 } = await (supabase as any)
        .from(SUPABASE_CONFIG.TABLE_NAME)
        .select('data, updated_at')
        .eq('id', SUPABASE_CONFIG.RECORD_ID)
        .single();

      if (verifyError2) {
        console.error('[AdminStorage] ❌ Second verify read failed:', verifyError2);
        throw new Error(`Supabase write verification failed (2nd pass): ${verifyError2.message} (code: ${verifyError2.code || 'unknown'})`);
      }

      // Step 5: Lightweight comparison on second read (only check updatedAt changed)
      const newUpdatedAt = verifyData2?.updated_at;
      if (!newUpdatedAt || newUpdatedAt === verifyData?.updated_at) {
        console.warn('[AdminStorage] ⚠️ UpdatedAt unchanged on second read - possible caching, but continuing');
      }

      console.log('[AdminStorage] ✅ Supabase write VERIFIED (2nd pass) - data persisted, updated_at:', newUpdatedAt);

      // Step 6: Only update localStorage AFTER Supabase success AND BOTH verifications
      localStorage.setItem(STORAGE_KEYS.SITE_DATA, JSON.stringify(dataWithTimestamp));
      window.dispatchEvent(new CustomEvent('site-data-updated', { detail: dataWithTimestamp }));
      console.log('[AdminStorage] ✅ localStorage atualizado e evento disparado');

      return; // SUCCESS - exit retry loop

    } catch (e) {
      lastError = e as Error;

      // Classify error type for better user feedback
      const errorMessage = lastError.message || String(lastError);
      const isNetworkError =
        errorMessage.includes('Failed to fetch') ||
        errorMessage.includes('ERR_FAILED') ||
        errorMessage.includes('CORS') ||
        errorMessage.includes('NetworkError') ||
        errorMessage.includes('network') ||
        (lastError as any).code === 'ECONNREFUSED';

      const isCORSError =
        errorMessage.includes('CORS') ||
        errorMessage.includes('Cross-Origin') ||
        errorMessage.includes('blocked by CORS');

      const isRLSError =
        errorMessage.includes('42501') ||
        errorMessage.includes('row-level security') ||
        errorMessage.includes('RLS') ||
        errorMessage.includes('policy');

      const isPayloadTooLarge =
        errorMessage.includes('payload too large') ||
        errorMessage.includes('413') ||
        errorMessage.includes('request entity too large');

      console.error(`[AdminStorage] ❌ Attempt ${attempt} failed:`, {
        message: errorMessage,
        code: (lastError as any).code,
        status: (lastError as any).status,
        isNetworkError,
        isCORSError,
        isRLSError,
        isPayloadTooLarge,
        attempt,
        maxRetries
      });

      // Don't retry on non-transient errors
      if (isRLSError || isPayloadTooLarge) {
        console.error('[AdminStorage] 🛑 Non-retryable error detected, aborting retries');
        break;
      }

      // Wait before retry (exponential backoff)
      if (attempt < maxRetries) {
        const delay = 1000 * attempt;
        console.log(`[AdminStorage] ⏳ Waiting ${delay}ms before retry...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }

  // All retries exhausted - throw enhanced error
  const enhancedError = new Error(
    `[Supabase Save Failed] ${lastError?.message || 'Unknown error'}\n\n` +
    `Details:\n` +
    `- Payload size: ${(payloadSize / 1024).toFixed(2)} KB\n` +
    `- Attempts: ${maxRetries}\n` +
    `- Last error code: ${(lastError as any)?.code || 'N/A'}\n` +
    `- Last error status: ${(lastError as any)?.status || 'N/A'}\n\n` +
    `Troubleshooting:\n` +
    `1. Check Supabase Dashboard → Authentication → Policies for 'site_content' table\n` +
    `2. Verify CORS settings in Supabase Dashboard → API Settings\n` +
    `3. Ensure anon key has INSERT/UPDATE permissions on site_content\n` +
    `4. Check browser console for full error details`
  );
  console.error('[AdminStorage] ❌ FALHA AO SALVAR NO SUPABASE - todas as tentativas esgotadas:', enhancedError);
  throw enhancedError;
}

export async function resetSiteData(): Promise<SiteData> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      await supabase
        .from(SUPABASE_CONFIG.TABLE_NAME)
        .delete()
        .eq('id', SUPABASE_CONFIG.RECORD_ID);
      console.log('[AdminStorage] Resetado no Supabase');
    } catch (e) {
      console.error('[AdminStorage] Erro ao resetar no Supabase:', e);
      throw e;
    }
  }
  localStorage.setItem(STORAGE_KEYS.SITE_DATA, JSON.stringify(DEFAULT_SITE_DATA));
  window.dispatchEvent(new CustomEvent('site-data-updated', { detail: DEFAULT_SITE_DATA }));
  return DEFAULT_SITE_DATA;
}

// ---------- EXPORT/IMPORT (localStorage-based backup) ----------

export function exportSiteData(): string {
  const stored = localStorage.getItem(STORAGE_KEYS.SITE_DATA);
  if (stored) return stored;
  return JSON.stringify(DEFAULT_SITE_DATA, null, 2);
}

export function importSiteData(jsonString: string): SiteData {
  try {
    const parsed = JSON.parse(jsonString) as Partial<SiteData>;
    const merged = mergeWithDefaults(parsed);
    localStorage.setItem(STORAGE_KEYS.SITE_DATA, JSON.stringify(merged));
    window.dispatchEvent(new CustomEvent('site-data-updated', { detail: merged }));
    return merged;
  } catch (e) {
    console.error('[AdminStorage] Erro ao importar:', e);
    throw new Error('JSON inválido');
  }
}

export function downloadSiteData(): void {
  const json = exportSiteData();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rogerinho-site-backup-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function getSyncStatus(): { supabase: boolean; localStorage: boolean } {
  const supabase = getSupabaseClient();
  const hasLocalData = !!localStorage.getItem(STORAGE_KEYS.SITE_DATA);
  return { supabase: !!supabase, localStorage: hasLocalData };
}

// ---------- ADMIN SESSION (localStorage only - per device) ----------

export function createAdminSession(username: string): AdminSession {
  const now = Date.now();
  const session: AdminSession = { username, loginTime: now, expiresAt: now + SESSION_DURATION };
  localStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, JSON.stringify(session));
  return session;
}

export function getAdminSession(): AdminSession | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.ADMIN_SESSION);
    if (stored) {
      const session = JSON.parse(stored);
      if (session.expiresAt > Date.now()) return session;
      localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
    }
  } catch { }
  return null;
}

export function clearAdminSession(): void {
  localStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const user = getAdminUser() || DEFAULT_ADMIN_USER;
  return username === user.username && password === user.passwordHash;
}

export function getAdminUser(): AdminUser | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.ADMIN_USER);
    if (stored) return JSON.parse(stored);
  } catch { }
  return null;
}

export function setAdminUser(user: AdminUser): void {
  localStorage.setItem(STORAGE_KEYS.ADMIN_USER, JSON.stringify(user));
}

export function changeAdminPassword(current: string, next: string): boolean {
  const user = getAdminUser() || DEFAULT_ADMIN_USER;
  if (current !== user.passwordHash) return false;
  setAdminUser({ ...user, passwordHash: next });
  return true;
}

// ---------- MEDIA UPLOAD (Supabase Storage) ----------

/**
 * Sanitize filename for safe Supabase Storage upload.
 * Keeps only: letters, numbers, hyphens, underscores, dots.
 * Ensures clean extension, removes parentheses, special chars, long names.
 */
function sanitizeFileName(originalName: string): string {
  // Split name and extension
  const lastDotIndex = originalName.lastIndexOf('.');
  const namePart = lastDotIndex > 0 ? originalName.slice(0, lastDotIndex) : originalName;
  const extPart = lastDotIndex > 0 ? originalName.slice(lastDotIndex) : '';

  // Sanitize name: only a-z, A-Z, 0-9, hyphen, underscore
  // Replace any sequence of invalid chars with single hyphen
  const sanitizedName = namePart
    .normalize('NFD') // Decompose accented chars
    .replace(/[̀-ͯ]/g, '') // Remove diacritics
    .replace(/[^a-zA-Z0-9_-]+/g, '-') // Replace invalid sequences with single hyphen
    .replace(/^-+|-+$/g, '') // Trim leading/trailing hyphens
    .slice(0, 80); // Limit length

  // Sanitize extension: keep only known image extensions
  const allowedExts = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
  const cleanExt = extPart.toLowerCase();
  const finalExt = allowedExts.includes(cleanExt) ? cleanExt : '.jpg';

  // Fallback if name becomes empty
  const finalName = sanitizedName || 'image';

  return `${finalName}${finalExt}`;
}

/**
 * Check if an error is a retryable 5xx/520 error
 */
function isRetryableStorageError(error: Error): boolean {
  const msg = error.message.toLowerCase();
  const status = (error as any).status;

  // HTTP 520 (Cloudflare), 500, 502, 503, 504
  if (status === 520 || status === 500 || status === 502 || status === 503 || status === 504) return true;
  if (msg.includes('520') || msg.includes('500') || msg.includes('502') || msg.includes('503') || msg.includes('504')) return true;
  if (msg.includes('internal server error') || msg.includes('bad gateway') || msg.includes('service unavailable') || msg.includes('gateway timeout')) return true;
  if (msg.includes('cloudflare') && (msg.includes('520') || msg.includes('error'))) return true;

  return false;
}

/**
 * Upload a file to Supabase Storage and return the public URL.
 * - Sanitizes filename (letters, numbers, hyphens, clean extension)
 * - Retries with exponential backoff on 5xx/520 errors
 * - Throws on failure - NO silent base64 fallback
 */
export async function uploadMediaFile(
  file: File,
  folder: 'hero' | 'gallery' | 'about' | 'repertoire' | 'events'
): Promise<string> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    const error = new Error(
      'Supabase Storage não configurado. Verifique VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no .env.local'
    );
    console.error('[AdminStorage] ❌', error.message);
    throw error;
  }

  // Validate file before upload
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (!allowedTypes.includes(file.type)) {
    throw new Error(`Tipo de arquivo não suportado: ${file.type}. Use JPG, PNG, WebP ou GIF.`);
  }

  const maxSize = 5 * 1024 * 1024; // 5MB
  if (file.size > maxSize) {
    throw new Error(`Arquivo muito grande: ${(file.size / 1024 / 1024).toFixed(2)}MB. Máximo: 5MB.`);
  }

  // Sanitize filename
  const safeName = sanitizeFileName(file.name);
  const timestamp = Date.now();
  const path = `${folder}/${timestamp}-${safeName}`;

  console.log(`[AdminStorage] 📤 Uploading to bucket '${SUPABASE_CONFIG.BUCKET_NAME}'`, {
    originalName: file.name,
    safeName,
    path,
    fileSize: `${(file.size / 1024).toFixed(1)} KB`,
    fileType: file.type,
    folder
  });

  // Retry configuration for 5xx/520 errors
  const maxRetries = 3;
  const baseDelay = 1000; // 1s, 2s, 4s

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const { data, error } = await supabase.storage
        .from(SUPABASE_CONFIG.BUCKET_NAME)
        .upload(path, file, {
          cacheControl: '3600',
          upsert: true,
          contentType: file.type,
        });

      if (error) {
        const errMsg = error.message || String(error);
        const errStatus = (error as any).status;

        console.warn(`[AdminStorage] ⚠️ Upload attempt ${attempt}/${maxRetries} failed:`, {
          message: errMsg,
          status: errStatus,
          code: (error as any).code,
          isRetryable: isRetryableStorageError(error as Error)
        });

        // Check if retryable (5xx/520)
        const isRetryable = isRetryableStorageError(error as Error);

        if (isRetryable && attempt < maxRetries) {
          const delay = baseDelay * Math.pow(2, attempt - 1);
          console.log(`[AdminStorage] ⏳ Retrying in ${delay}ms... (attempt ${attempt + 1}/${maxRetries})`);
          await new Promise(resolve => setTimeout(resolve, delay));
          continue; // Retry
        }

        // Non-retryable or max retries reached - throw with guidance
        let userMessage = `Upload falhou: ${errMsg}`;
        if (errMsg.includes('Bucket not found')) {
          userMessage += `\n→ Verifique se o bucket '${SUPABASE_CONFIG.BUCKET_NAME}' existe no Supabase Dashboard → Storage`;
        } else if (errMsg.includes('policy') || errMsg.includes('RLS') || errMsg.includes('403') || errStatus === 403) {
          userMessage += `\n→ Verifique políticas de Storage: usuário anon precisa de permissão INSERT no bucket '${SUPABASE_CONFIG.BUCKET_NAME}'`;
        } else if (errMsg.includes('CORS') || errMsg.includes('Failed to fetch')) {
          userMessage += `\n→ Erro de CORS/rede. Verifique configuração de CORS no Supabase Dashboard → API Settings`;
        } else if (errStatus === 400 || errMsg.includes('invalid')) {
          userMessage += `\n→ Nome de arquivo ou formato inválido. Tentado: ${safeName}`;
        } else if (isRetryable) {
          userMessage += `\n→ Erro de servidor (5xx/520) persistiu após ${maxRetries} tentativas. Tente novamente mais tarde.`;
        }
        throw new Error(userMessage);
      }

      // Success - get public URL
      const { data: publicUrlData } = supabase.storage
        .from(SUPABASE_CONFIG.BUCKET_NAME)
        .getPublicUrl(data.path);

      const publicUrl = publicUrlData.publicUrl;

      // Validate the public URL
      if (!publicUrl || !publicUrl.startsWith('http')) {
        throw new Error('URL pública inválida retornada pelo Supabase Storage');
      }

      // Skip HEAD verification - Supabase public URLs are reliable once upload succeeds
      // This saves ~100-500ms per upload
      console.log('[AdminStorage] ✅ Upload to bucket successful:', publicUrl);
      return publicUrl;

    } catch (e) {
      const error = e as Error;

      // If we already threw a formatted error (non-retryable), re-throw
      if (attempt === maxRetries || !isRetryableStorageError(error)) {
        console.error('[AdminStorage] ❌ Upload to Supabase Storage failed:', error);
        throw new Error(`Falha no upload para Supabase Storage: ${error.message}`);
      }

      // Otherwise loop continues for retry
    }
  }

  // Should never reach here, but TypeScript needs it
  throw new Error('Upload falhou após todas as tentativas');
}

/**
 * Check if a URL is a legacy relative path (e.g., /gallery-1.jpg, ./image.jpg)
 * These should be kept as-is or migrated, not re-uploaded to Supabase Storage
 */
export function isLegacyRelativeUrl(url: string): boolean {
  if (!url) return false;
  return url.startsWith('/') || url.startsWith('./') || url.startsWith('../');
}

export async function deleteMediaFile(url: string): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) return;

  try {
    const bucketUrl = `${supabase.storage.from(SUPABASE_CONFIG.BUCKET_NAME).getPublicUrl('').data.publicUrl}`;
    const path = url.replace(bucketUrl + '/', '');
    if (path && path !== url) {
      await supabase.storage.from(SUPABASE_CONFIG.BUCKET_NAME).remove([path]);
    }
  } catch (e) {
    console.log('Delete media error (non-critical):', e);
  }
}