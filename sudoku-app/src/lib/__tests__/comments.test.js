// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('../supabaseClient', () => ({
  supabase: null,
}));

import { fetchComments, submitComment } from '../comments';

describe('comments.js', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('rejects invalid author or too-short message', async () => {
    const noAuthor = await submitComment({ author: '   ', message: 'Muy bueno!' });
    expect(noAuthor.ok).toBe(false);

    const shortMsg = await submitComment({ author: 'Ana', message: 'ok' });
    expect(shortMsg.ok).toBe(false);
  });

  it('sanitizes HTML tags and stores comment in localStorage when supabase is null', async () => {
    const res = await submitComment({
      author: '  <b>Dani</b>  ',
      message: '  Me encantó el diseño <script>x</script> de cuaderno!  ',
    });
    expect(res.ok).toBe(true);

    const list = await fetchComments();
    expect(list).toHaveLength(1);
    expect(list[0].author).toBe('Dani');
    expect(list[0].message).toBe('Me encantó el diseño x de cuaderno!');
  });

  it('enforces cooldown between consecutive comments', async () => {
    const first = await submitComment({ author: 'Leo', message: 'Primer comentario' });
    expect(first.ok).toBe(true);

    const second = await submitComment({ author: 'Leo', message: 'Segundo rápido' });
    expect(second.ok).toBe(false);
    expect(second.error).toContain('Espera');
  });
});
