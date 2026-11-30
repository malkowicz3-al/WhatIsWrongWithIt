import type { Bug, Session, Task, TaskState } from './types';

export function score(bugs: Bug[], selected: number[], hintsShown: number[] = []) {
  const found: number[] = [];
  const missed: number[] = [];
  bugs.forEach((b, i) => (b.lines.some(l => selected.includes(l)) ? found : missed).push(i));
  const others = selected.filter(l => !bugs.some(b => b.lines.includes(l))); // „inne uwagi” kandydata
  const hinted = found.filter(i => hintsShown.includes(i)); // znalezione z podpowiedzią (także później ukrytą)
  return { found, missed, others, hinted };
}

/** Włącza/wyłącza podpowiedź; włączenie zapisuje też trwale w hintsShown. */
export function toggleHint(st: TaskState, bug: number): TaskState {
  const hints = st.hints ?? [];
  if (hints.includes(bug)) return { ...st, hints: hints.filter(b => b !== bug) };
  const shown = st.hintsShown ?? [];
  return { ...st, hints: [...hints, bug], hintsShown: shown.includes(bug) ? shown : [...shown, bug] };
}

/** Okolica błędów z podpowiedzią: ±2 wokół każdej linii błędu (suma), przycięte do 1..lineCount. */
export function hintArea(bugs: Bug[], hints: number[], lineCount: number) {
  const area = new Set<number>();
  for (const i of hints)
    for (const l of bugs[i]?.lines ?? [])
      for (let n = Math.max(1, l - 2); n <= Math.min(lineCount, l + 2); n++) area.add(n);
  return area;
}

/** Wynik każdego zadania do raportu; null = nie omówione (nieodwiedzone i bez zaznaczeń/podpowiedzi). */
export function report(tasks: Task[], s: Session) {
  return tasks.map((t, i) => {
    const st = s.tasks[t.id];
    return i <= s.visited || st ? score(t.bugs, st?.selected ?? [], st?.hintsShown) : null;
  });
}
