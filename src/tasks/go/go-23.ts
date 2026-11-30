import code from './go-23.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-23',
  language: 'go',
  title: 'Zakres odczytów czujnika',
  summary: 'Range zwraca najmniejszą i największą wartość z listy odczytów.',
  code,
  bugs: [
    {
      lines: [17],
      category: 'logika',
      hint: 'Z czym porównywana jest wartość przy szukaniu maksimum?',
      description: 'Zła zmienna w porównaniu: maksimum jest aktualizowane, gdy wartość przekracza lo, więc hi to zwykle ostatni odczyt, a nie największy. Powinno być if r.Value > hi.',
    },
  ],
} satisfies Task;
