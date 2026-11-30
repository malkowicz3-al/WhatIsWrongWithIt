import code from './kt-07.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-07',
  language: 'kotlin',
  title: 'Rezerwacja pokoju',
  summary: 'Serwis zapisuje rezerwację pokoju, jeśli w podanym terminie pokój nie jest już zajęty przez inną rezerwację.',
  code,
  bugs: [
    {
      lines: [20, 21],
      category: 'logika',
      hint: 'Czy rezerwacja 1–5 i nowa 3–8 zostaną uznane za kolizję?',
      description: 'Logika: overlaps wykrywa tylko sytuację, gdy jedna rezerwacja w całości mieści się w drugiej — częściowe nakładanie przechodzi. Poprawny warunek: a.from.isBefore(b.to) && b.from.isBefore(a.to).',
    },
  ],
} satisfies Task;
