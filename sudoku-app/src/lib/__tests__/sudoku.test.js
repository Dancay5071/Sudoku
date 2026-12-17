import { describe, it, expect } from 'vitest';
import {
  generateSolvedBoard,
  createPuzzle,
  isValidPlacement,
  isBoardComplete,
  gridTo2D,
} from '../sudoku';

function assertValidSolvedBoard(board, size) {
  const boxSize = Math.sqrt(size);
  expect(board).toHaveLength(size);

  // Check rows
  for (let r = 0; r < size; r++) {
    expect(board[r]).toHaveLength(size);
    expect(new Set(board[r]).size).toBe(size);
    for (const val of board[r]) {
      expect(val).toBeGreaterThanOrEqual(1);
      expect(val).toBeLessThanOrEqual(size);
    }
  }

  // Check columns
  for (let c = 0; c < size; c++) {
    const col = board.map(row => row[c]);
    expect(new Set(col).size).toBe(size);
  }

  // Check boxes
  for (let br = 0; br < boxSize; br++) {
    for (let bc = 0; bc < boxSize; bc++) {
      const boxVals = new Set();
      for (let r = br * boxSize; r < (br + 1) * boxSize; r++) {
        for (let c = bc * boxSize; c < (bc + 1) * boxSize; c++) {
          boxVals.add(board[r][c]);
        }
      }
      expect(boxVals.size).toBe(size);
    }
  }
}

describe('sudoku.js', () => {
  it('generates a valid solved 9x9 board', () => {
    const board = generateSolvedBoard(9);
    assertValidSolvedBoard(board, 9);
  });

  it('generates a valid solved 16x16 board', () => {
    const board = generateSolvedBoard(16);
    assertValidSolvedBoard(board, 16);
  });

  it('creates a puzzle with exact clue counts for 9x9 difficulties', () => {
    const solved = generateSolvedBoard(9);
    const expected = { 'Fácil': 46, 'Medio': 36, 'Difícil': 26 };

    for (const [difficulty, clues] of Object.entries(expected)) {
      const puzzle = createPuzzle(solved, difficulty, 9);
      expect(puzzle).toHaveLength(81);
      const givenCount = puzzle.filter(c => c.isGiven && c.value !== null).length;
      const emptyCount = puzzle.filter(c => !c.isGiven && c.value === null).length;
      expect(givenCount).toBe(clues);
      expect(emptyCount).toBe(81 - clues);
    }
  });

  it('creates a puzzle with exact clue counts for 16x16 difficulties', () => {
    const solved = generateSolvedBoard(16);
    const expected = { 'Fácil': 150, 'Medio': 120, 'Difícil': 96 };

    for (const [difficulty, clues] of Object.entries(expected)) {
      const puzzle = createPuzzle(solved, difficulty, 16);
      expect(puzzle).toHaveLength(256);
      const givenCount = puzzle.filter(c => c.isGiven && c.value !== null).length;
      expect(givenCount).toBe(clues);
    }
  });

  it('validates placements against row, column, and box constraints', () => {
    const board = generateSolvedBoard(9);
    const targetVal = board[0][0];

    expect(isValidPlacement(board, 0, 0, targetVal, 9)).toBe(true);

    // Same row conflict
    expect(isValidPlacement(board, 0, 1, targetVal, 9)).toBe(false);
    // Same col conflict
    expect(isValidPlacement(board, 1, 0, targetVal, 9)).toBe(false);
    // Same box conflict
    expect(isValidPlacement(board, 1, 1, targetVal, 9)).toBe(false);
  });

  it('detects board completion and converts grid to 2D', () => {
    const solved = generateSolvedBoard(9);
    const fullGrid = solved.flat().map(val => ({
      value: val,
      notes: [],
      isGiven: true,
      isError: false,
      solution: val,
    }));

    expect(isBoardComplete(fullGrid)).toBe(true);
    expect(gridTo2D(fullGrid, 9)).toEqual(solved);

    const incompleteGrid = fullGrid.map((c, idx) =>
      idx === 0 ? { ...c, value: null } : c
    );
    expect(isBoardComplete(incompleteGrid)).toBe(false);
  });
});
