import { describe, expect, it } from 'vitest';
import { hintArea, score, toggleHint } from './score';
import type { Bug } from './types';

const bug = (lines: number[]): Bug => ({ lines, category: 'logika', hint: 'h', description: 'd' });
const bugs = [bug([3]), bug([7, 8, 9]), bug([12])];

describe('score', () => {
  it('wszystkie trafione', () => {
    expect(score(bugs, [3, 8, 12])).toEqual({ found: [0, 1, 2], missed: [], falseAlarms: [], hinted: [] });
  });
  it('nic nie zaznaczone', () => {
    expect(score(bugs, [])).toEqual({ found: [], missed: [0, 1, 2], falseAlarms: [], hinted: [] });
  });
  it('bug wieloliniowy trafiony jedną linią', () => {
    expect(score(bugs, [9]).found).toEqual([1]);
  });
  it('fałszywe alarmy', () => {
    expect(score(bugs, [1, 3, 20])).toEqual({ found: [0], missed: [1, 2], falseAlarms: [1, 20], hinted: [] });
  });
  it('linia wspólna dla dwóch bugów trafia oba', () => {
    expect(score([bug([4, 5]), bug([5, 6])], [5])).toEqual({ found: [0, 1], missed: [], falseAlarms: [], hinted: [] });
  });
  it('znalezione z podpowiedzią', () => {
    expect(score(bugs, [3, 8], [1, 2]).hinted).toEqual([1]);
  });
});

describe('toggleHint', () => {
  it('ukrycie podpowiedzi zostawia ją w hintsShown', () => {
    const on = toggleHint({ selected: [], checked: false }, 1);
    expect(on).toEqual({ selected: [], checked: false, hints: [1], hintsShown: [1] });
    const off = toggleHint(on, 1);
    expect(off.hints).toEqual([]);
    expect(off.hintsShown).toEqual([1]);
    expect(toggleHint(off, 1).hintsShown).toEqual([1]);
  });
});

describe('hintArea', () => {
  it('okolica ±2 linie, przycięta do kodu, suma obszarów', () => {
    expect([...hintArea(bugs, [0, 2], 13)].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 10, 11, 12, 13]);
  });
  it('nieciągłe linie błędu: osobne obszary, bez luki między nimi', () => {
    expect([...hintArea([bug([3, 20])], [0], 30)].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 18, 19, 20, 21, 22]);
  });
  it('bez podpowiedzi pusto', () => {
    expect(hintArea(bugs, [], 13).size).toBe(0);
  });
});
