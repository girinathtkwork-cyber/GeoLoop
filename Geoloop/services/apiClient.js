import { createClient } from '@supabase/supabase-js';

// TODO: Replace with your actual Supabase credentials
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/**
 * Generic API wrapper for consistent error handling.
 * When backend is ready, all services call through this.
 */
export async function apiCall(fn) {
  try {
    const result = await fn();
    return { data: result, error: null };
  } catch (error) {
    console.error('[API Error]', error.message);
    return { data: null, error: error.message };
  }
}
