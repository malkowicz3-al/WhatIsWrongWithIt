import code from './gn-03.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-03',
  language: 'general',
  title: 'Kalendarz spotkań',
  summary: 'Kalendarz rezerwuje spotkania bez nakładania się terminów, usuwa spotkania już zakończone i zwraca nadchodzące.',
  code,
  bugs: [
    {
      lines: [9],
      category: 'logika',
      hint: 'Czy da się zarezerwować spotkanie 11:00–12:00 zaraz po 10:00–11:00?',
      description: 'Off-by-one na granicy: przy <= spotkania stykające się końcem i początkiem (10–11 i 11–12) są uznane za kolizję. Przedziały są półotwarte: start < meeting.end and meeting.start < end.',
    },
    {
      lines: [15, 17],
      category: 'semantyka',
      hint: 'Co dzieje się z iteracją, gdy lista się skraca?',
      description: 'Modyfikacja kolekcji podczas iteracji: usuwanie z self._meetings w pętli po tej samej liście przesuwa elementy i część zakończonych spotkań zostaje pominięta (albo iterator rzuca wyjątek). Zbuduj nową listę z niezakończonych spotkań i przypisz ją.',
    },
  ],
} satisfies Task;
