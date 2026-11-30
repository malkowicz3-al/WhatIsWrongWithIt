import code from './kt-17.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-17',
  language: 'kotlin',
  title: 'Raport aktywności',
  summary: 'Raport zlicza zdarzenia audytowe użytkowników od podanej chwili i zwraca najbardziej aktywnych użytkowników.',
  code,
  bugs: [
    {
      lines: [7, 8, 9, 10],
      category: 'Clean Code',
      hint: 'Co robi proc i co znaczą l, d, tmp, res?',
      description: 'Złe nazwy: proc, l, d, tmp, res nic nie mówią — trzeba czytać ciało metody, żeby zrozumieć, co robi. Np. countByUser(events, since), a zmienne pośrednie usuń: events.filter { it.at.isAfter(since) }.groupingBy { it.userId }.eachCount().',
    },
    {
      lines: [16, 17],
      category: 'Clean Code',
      hint: 'Kto wywołuje formatLegacy?',
      description: 'Martwy kod: prywatna metoda formatLegacy nie jest nigdzie używana. Usuń ją — historia zostaje w gicie.',
    },
  ],
} satisfies Task;
