import { describe, expect, it } from 'vitest';
import { merge } from './session';
import type { Session } from './types';

const s = (rev: number, extra: Partial<Session> = {}): Session => ({ index: rev, visited: rev, rev, by: 'a', tasks: {}, ...extra });

describe('merge', () => {
  it('starszy rev odrzucony', () => {
    expect(merge(s(3), s(2))).toEqual(s(3));
  });

  it('nowszy rev przyjęty', () => {
    expect(merge(s(1), s(4))).toEqual(s(4));
  });

  it('równy rev: oba okna wybierają ten sam stan', () => {
    const a = s(3, { by: 'a', index: 1 });
    const b = s(3, { by: 'b', index: 2 });
    expect(merge(a, b)).toEqual(b);
    expect(merge(b, a)).toEqual(b);
  });

  it('ended lepkie, także lokalne przy równym rev', () => {
    expect(merge(s(3, { ended: true }), s(5))).toEqual(s(5, { ended: true }));
    const a = s(3, { by: 'a', ended: true });
    const b = s(3, { by: 'b', index: 2 });
    expect(merge(a, b)).toEqual({ ...b, ended: true });
    expect(merge(b, a)).toEqual({ ...b, ended: true });
  });
});
