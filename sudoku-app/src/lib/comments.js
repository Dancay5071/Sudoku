import { supabase } from './supabaseClient';

export const MAX_AUTHOR_LEN = 20;
export const MIN_MESSAGE_LEN = 3;
export const MAX_MESSAGE_LEN = 240;

const LOCAL_STORAGE_KEY = 'sudoku_local_comments';
const COOLDOWN_KEY = 'sudoku_comment_last_post';
const COOLDOWN_MS = 15_000;

function sanitizeText(raw, maxLen) {
  const withoutTags = String(raw ?? '')
    .trim()
    .slice(0, maxLen)
    .replace(/<[^>]*>/g, '');

  return Array.from(withoutTags)
    .filter(ch => ch.charCodeAt(0) > 31)
    .join('')
    .trim();
}

export function validateComment({ author, message }) {
  if (!author || author.length < 1 || author.length > MAX_AUTHOR_LEN) {
    return { valid: false, reason: 'invalid author' };
  }
  if (!message || message.length < MIN_MESSAGE_LEN || message.length > MAX_MESSAGE_LEN) {
    return { valid: false, reason: 'invalid message' };
  }
  return { valid: true };
}

function getLocalComments(limit = 30) {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    const items = raw ? JSON.parse(raw) : [];
    return items.slice(0, limit);
  } catch {
    return [];
  }
}

function saveLocalComment(entry) {
  try {
    const current = getLocalComments(50);
    const next = [
      {
        id: Date.now(),
        author: entry.author,
        message: entry.message,
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...current,
    ];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next.slice(0, 50)));
    return true;
  } catch {
    return false;
  }
}

export function getRemainingCooldownMs() {
  try {
    const last = Number(localStorage.getItem(COOLDOWN_KEY) || 0);
    const diff = Date.now() - last;
    return diff < COOLDOWN_MS ? COOLDOWN_MS - diff : 0;
  } catch {
    return 0;
  }
}

function markPostedNow() {
  try {
    localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
  } catch {
    // Ignore storage errors
  }
}

export async function fetchComments(limit = 30) {
  if (!supabase) {
    return getLocalComments(limit);
  }

  try {
    const { data, error } = await supabase
      .from('comments')
      .select('id, author, message, created_at')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;

    return (data ?? []).map(row => ({
      id: row.id,
      author: row.author,
      message: row.message,
      createdAt: row.created_at ? row.created_at.slice(0, 10) : new Date().toISOString().slice(0, 10),
    }));
  } catch (err) {
    console.warn('[comments] Supabase fetch failed. Falling back to LocalStorage.', err.message);
    return getLocalComments(limit);
  }
}

export async function submitComment({ author, message }) {
  const sanitized = {
    author: sanitizeText(author, MAX_AUTHOR_LEN),
    message: sanitizeText(message, MAX_MESSAGE_LEN),
  };

  const { valid, reason } = validateComment(sanitized);
  if (!valid) {
    return { ok: false, error: reason === 'invalid author' ? 'Ingresa tu nombre.' : 'Escribe al menos 3 caracteres.' };
  }

  const remaining = getRemainingCooldownMs();
  if (remaining > 0) {
    return {
      ok: false,
      error: `Espera ${Math.ceil(remaining / 1000)}s antes de publicar otra nota.`,
    };
  }

  if (!supabase) {
    const ok = saveLocalComment(sanitized);
    if (ok) markPostedNow();
    return { ok };
  }

  try {
    const { error } = await supabase
      .from('comments')
      .insert([{ author: sanitized.author, message: sanitized.message }]);

    if (error) throw error;
    markPostedNow();
    return { ok: true };
  } catch (err) {
    console.warn('[comments] Supabase insert failed. Falling back to LocalStorage.', err.message);
    const ok = saveLocalComment(sanitized);
    if (ok) markPostedNow();
    return { ok };
  }
}
