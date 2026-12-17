import { describe, it, expect } from 'vitest';
import {
  valueToDisplay,
  displayToValue,
  getValidKeys,
  formatTime,
  getPeers,
  computeCompletedCells,
  getBoxVariant,
} from '../gameUtils';

describe('gameUtils.js', () => {
  it('converts values to display and back for 9x9 and 16x16', () => {
    expect(valueToDisplay(null, 9)).toBeNull();
    expect(valueToDisplay(5, 9)).toBe('5');
    expect(displayToValue('5', 9)).toBe(5);
    expect(displayToValue('0', 9)).toBeNull();

    expect(valueToDisplay(10, 16)).toBe('A');
    expect(valueToDisplay(16, 16)).toBe('0');
    expect(displayToValue('a', 16)).toBe(10);
    expect(displayToValue('0', 16)).toBe(16);
    expect(displayToValue('Z', 16)).toBeNull();
  });

  it('returns valid keys for 9x9 and 16x16', () => {
    expect(getValidKeys(9)).toHaveLength(9);
    expect(getValidKeys(16)).toHaveLength(16);
  });

  it('formats elapsed seconds as MM:SS', () => {
    expect(formatTime(0)).toBe('00:00');
    expect(formatTime(65)).toBe('01:05');
    expect(formatTime(600)).toBe('10:00');
  });

  it('computes 20 unique peers for a 9x9 cell (excluding self)', () => {
    const peers = getPeers(0, 9);
    expect(peers.size).toBe(20);
    expect(peers.has(0)).toBe(false);
    expect(peers.has(1)).toBe(true); // row
    expect(peers.has(9)).toBe(true); // col
    expect(peers.has(10)).toBe(true); // box
  });

  it('computes completed rows, columns, and boxes', () => {
    // 9x9 grid where only row 0 is solved
    const grid = Array.from({ length: 81 }, (_, idx) => ({
      value: idx < 9 ? (idx % 9) + 1 : null,
      solution: (idx % 9) + 1,
    }));

    const completed = computeCompletedCells(grid, 9);
    expect(completed.size).toBe(9);
    for (let i = 0; i < 9; i++) {
      expect(completed.has(i)).toBe(true);
    }
    expect(completed.has(9)).toBe(false);
  });

  it('alternates box variants in checkerboard pattern', () => {
    expect(getBoxVariant(0, 9)).toBe(0); // box (0,0)
    expect(getBoxVariant(3, 9)).toBe(1); // box (0,1)
    expect(getBoxVariant(27, 9)).toBe(1); // box (1,0)
    expect(getBoxVariant(30, 9)).toBe(0); // box (1,1)
  });
});
