import { describe, expect, it } from 'vitest';
import { score } from './score';
import type { Bug } from './types';

const bug = (lines: number[]): Bug => ({ lines, category: 'logika', hint: 'h', description: 'd' });
const bugs = [bug([3]), bug([7, 8, 9]), bug([12])];

describe('score', () => {
  it('wszystkie trafione', () => {
    expect(score(bugs, [3, 8, 12])).toEqual({ found: [0, 1, 2], missed: [], falseAlarms: [] });
  });
  it('nic nie zaznaczone', () => {
    expect(score(bugs, [])).toEqual({ found: [], missed: [0, 1, 2], falseAlarms: [] });
  });
  it('bug wieloliniowy trafiony jedną linią', () => {
    expect(score(bugs, [9]).found).toEqual([1]);
  });
  it('fałszywe alarmy', () => {
    expect(score(bugs, [1, 3, 20])).toEqual({ found: [0], missed: [1, 2], falseAlarms: [1, 20] });
  });
  it('linia wspólna dla dwóch bugów trafia oba', () => {
    expect(score([bug([4, 5]), bug([5, 6])], [5])).toEqual({ found: [0, 1], missed: [], falseAlarms: [] });
  });
});
