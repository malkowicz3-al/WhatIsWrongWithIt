import code from './kt-15.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-15',
  language: 'kotlin',
  title: 'Oceny z egzaminu',
  summary: 'Kalkulator zamienia liczbę punktów studenta na ocenę 2–5, zwraca listę osób, które nie zdały, oraz ranking studentów według punktów.',
  code,
  bugs: [
    {
      lines: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
      category: 'KISS',
      hint: 'Czy da się to zapisać bez trzech poziomów zagnieżdżenia?',
      description: 'KISS: zagnieżdżone if/else są trudne do czytania. Użyj jednego when od najwyższego progu: when { points >= 90 -> 5; points >= 70 -> 4; points >= 50 -> 3; else -> 2 }, a progi najlepiej nazwać stałymi.',
    },
    {
      lines: [23, 24],
      category: 'semantyka',
      hint: 'Co się dzieje z listą przekazaną przez wywołującego?',
      description: 'Efekt uboczny na argumencie: sortByDescending sortuje w miejscu listę wywołującego — metoda, która ma tylko zwrócić ranking, po cichu zmienia cudze dane. Przyjmij List<Student> i zwróć nową listę: students.sortedByDescending { it.points }.',
    },
  ],
} satisfies Task;
