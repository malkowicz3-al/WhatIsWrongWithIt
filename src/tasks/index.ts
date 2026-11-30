import type { Language, Task } from '../types';

const mods = import.meta.glob<{ default: Task }>('./*/*.ts', { eager: true });

export const TASKS: Task[] = Object.values(mods)
  .map(m => ({
    ...m.default,
    code: m.default.code.replace(/\r\n/g, '\n').trimEnd(), // CRLF i końcowy \n psułyby numery linii
  }))
  .sort((a, b) => a.id.localeCompare(b.id));

export const byId = new Map(TASKS.map(t => [t.id, t]));

export const tasksOf = (lang: Language) => TASKS.filter(t => t.language === lang);

export function drawKey(lang: Language, n: number, rand = Math.random): string {
  const ids = tasksOf(lang).map(t => t.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids.slice(0, n).join('.');
}

export function parseKey(key: string): { tasks: Task[] } | { unknown: string[] } {
  const ids = key.split('.').filter(Boolean);
  const unknown = ids.filter(id => !byId.has(id));
  if (unknown.length || !ids.length) return { unknown };
  return { tasks: ids.map(id => byId.get(id)!) };
}
