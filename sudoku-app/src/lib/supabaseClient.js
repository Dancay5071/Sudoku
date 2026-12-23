import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const rawAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

function isValidHttpUrl(value) {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

let client = null;

if (!rawUrl || !rawAnonKey) {
  console.error(
    '[supabaseClient] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY.\n' +
    'Create a .env.local file in sudoku-app/ with these variables.'
  );
} else if (!isValidHttpUrl(rawUrl)) {
  console.error(
    '[supabaseClient] Invalid VITE_SUPABASE_URL (must start with http:// or https://):',
    rawUrl
  );
} else {
  try {
    client = createClient(rawUrl, rawAnonKey);
  } catch (err) {
    console.error('[supabaseClient] Failed to initialize Supabase client:', err.message);
  }
}

export const supabase = client;
