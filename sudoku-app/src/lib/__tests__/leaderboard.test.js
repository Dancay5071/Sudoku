// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('../supabaseClient', () => ({
  supabase: null,
}));

import { calculateScore, fetchTopScores, submitScore } from '../leaderboard';

describe('leaderboard.js', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('calculates scores with time and error penalties clamped to MIN_SCORE', () => {
    expect(
      calculateScore({ elapsedTime: 100, errorCount: 1, difficulty: 'Fácil', boardSize: 9 })
    ).toBe(2700);

    expect(
      calculateScore({ elapsedTime: 20_000, errorCount: 3, difficulty: 'Fácil', boardSize: 9 })
    ).toBe(100);
  });

  it('rejects invalid entries on submitScore', async () => {
    const emptyName = await submitScore({
      name: '   ',
      score: 2500,
      elapsedTime: 100,
      errorCount: 0,
      difficulty: 'Fácil',
      boardSize: 9,
    });
    expect(emptyName).toBe(false);

    const outOfRangeScore = await submitScore({
      name: 'Ana',
      score: 99999,
      elapsedTime: 10,
      errorCount: 0,
      difficulty: 'Fácil',
      boardSize: 9,
    });
    expect(outOfRangeScore).toBe(false);
  });

  it('sanitizes names and falls back to localStorage when supabase is null', async () => {
    const ok = await submitScore({
      name: '  <b>Dani</b>  ',
      score: 2900,
      elapsedTime: 100,
      errorCount: 0,
      difficulty: 'Fácil',
      boardSize: 9,
    });
    expect(ok).toBe(true);

    const scores = await fetchTopScores(9, 'Fácil');
    expect(scores).toHaveLength(1);
    expect(scores[0].name).toBe('Dani');
    expect(scores[0].score).toBe(2900);
  });
});
