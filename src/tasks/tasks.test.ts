import { describe, expect, it } from 'vitest';
import { CATEGORIES, LANGUAGES, type Language } from '../types';
import { TASKS, drawKey, parseKey, tasksOf } from './index';

describe('baza zadań', () => {
  it('unikalne ID', () => {
    expect(new Set(TASKS.map(t => t.id)).size).toBe(TASKS.length);
  });

  it('co najmniej 1 zadanie na język', () => {
    for (const lang of Object.keys(LANGUAGES) as Language[]) expect(tasksOf(lang).length).toBeGreaterThan(0);
  });

  for (const t of TASKS) {
    it(t.id, () => {
      expect(t.id).toMatch(new RegExp(`^${LANGUAGES[t.language].prefix}-[0-9]{2}$`));
      expect(t.title.trim()).not.toBe('');
      expect(t.summary.trim()).not.toBe('');
      expect(t.code.trim()).not.toBe('');
      expect(t.title).not.toMatch(/bug|błąd/i);
      expect(t.code).not.toMatch(/bug|fixme/i);
      expect(t.bugs.length).toBeGreaterThanOrEqual(2);
      expect(t.bugs.length).toBeLessThanOrEqual(3);
      expect(t.bugs.some(b => b.category === 'semantyka'), 'brak błędu semantycznego').toBe(true);
      const count = t.code.split('\n').length;
      expect(count >= 10 && count <= 40, `${count} linii`).toBe(true);
      const allLines = t.bugs.flatMap(b => b.lines);
      expect(new Set(allLines).size, 'linie błędów się pokrywają').toBe(allLines.length);
      for (const b of t.bugs) {
        expect(b.lines.length).toBeGreaterThan(0);
        for (const l of b.lines) expect(Number.isInteger(l) && l >= 1 && l <= count, `linia ${l}`).toBe(true);
        expect(CATEGORIES).toContain(b.category);
        expect(b.hint.trim()).not.toBe('');
        expect(b.description.trim()).not.toBe('');
      }
    });
  }
});

describe('drawKey / parseKey', () => {
  it('losuje bez powtórzeń i z poprawną długością', () => {
    const all = tasksOf('kotlin').length;
    const ids = drawKey('kotlin', all).split('.');
    expect(ids.length).toBe(all);
    expect(new Set(ids).size).toBe(all);
    expect(ids.every(id => id.startsWith('kt-'))).toBe(true);
    expect(drawKey('kotlin', 1).split('.').length).toBe(1);
  });

  it('ogranicza n do liczby zadań języka', () => {
    expect(drawKey('go', 999).split('.').length).toBe(tasksOf('go').length);
  });

  it('parseKey zwraca zadania albo nieznane ID', () => {
    const key = drawKey('react', 1);
    expect(parseKey(key)).toEqual({ tasks: [tasksOf('react').find(t => t.id === key)] });
    expect(parseKey(`${key}.xx-99.kt-999`)).toEqual({ unknown: ['xx-99', 'kt-999'] });
    expect(parseKey('')).toEqual({ unknown: [] });
  });
});
