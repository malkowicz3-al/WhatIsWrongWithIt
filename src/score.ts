import type { Bug } from './types';

export function score(bugs: Bug[], selected: number[]) {
  const found: number[] = [];
  const missed: number[] = [];
  bugs.forEach((b, i) => (b.lines.some(l => selected.includes(l)) ? found : missed).push(i));
  const falseAlarms = selected.filter(l => !bugs.some(b => b.lines.includes(l)));
  return { found, missed, falseAlarms };
}
