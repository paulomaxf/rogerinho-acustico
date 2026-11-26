/** Supabase Client - Singleton para acesso ao banco e storage */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Flag para indicar se Supabase está configurado
export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

// Cliente Supabase (lazy initialization)
let _supabase: ReturnType<typeof createClient> | null = null;

export function getSupabaseClient() {
  if (!isSupabaseConfigured) return null;

  if (!_supabase) {
    _supabase = createClient(supabaseUrl, supabaseAnonKey);
  }
  return _supabase;
}

// Tipos para a tabela site_content
export interface SiteContentRow {
  id: string;
  data: unknown; // JSONB com todo o SiteData
  updated_at: string;
  created_at: string;
}

// Configurações
export const SUPABASE_CONFIG = {
  TABLE_NAME: 'site_content',
  RECORD_ID: 'rogerinho-show',
  BUCKET_NAME: 'midia-rogerinho',
  BUCKET_PUBLIC: true,
} as const;

// Helpers para upload de mídia
export async function uploadMedia(
  file: File,
  path: string
): Promise<{ url: string | null; error: Error | null }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { url: null, error: new Error('Supabase não configurado') };

  try {
    const { data, error } = await supabase.storage
      .from(SUPABASE_CONFIG.BUCKET_NAME)
      .upload(path, file, {
        cacheControl: '3600',
        upsert: true,
        contentType: file.type,
      });

    if (error) throw error;

    const { data: publicUrlData } = supabase.storage
      .from(SUPABASE_CONFIG.BUCKET_NAME)
      .getPublicUrl(data.path);

    return { url: publicUrlData.publicUrl, error: null };
  } catch (error) {
    return { url: null, error: error as Error };
  }
}

export async function deleteMedia(path: string): Promise<Error | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return new Error('Supabase não configurado');

  try {
    const { error } = await supabase.storage
      .from(SUPABASE_CONFIG.BUCKET_NAME)
      .remove([path]);
    return error;
  } catch (error) {
    return error as Error;
  }
}