import code from './kt-13.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-13',
  language: 'kotlin',
  title: 'Wysyłka newslettera',
  summary: 'Serwis wysyła wydanie newslettera do subskrybentów, pomija wypisane adresy i zwraca liczbę wysłanych wiadomości.',
  code,
  bugs: [
    {
      lines: [11, 13],
      category: 'wydajność',
      hint: 'Ile porównań wykona contains dla 100 000 subskrybentów i 50 000 wypisanych?',
      description: 'Wydajność: contains na liście w pętli to O(n·m). Przekaż Set<String> (albo zrób unsubscribed.toSet() raz przed filtrem) — sprawdzenie staje się O(1).',
    },
    {
      lines: [15],
      category: 'logika',
      hint: 'Czy zwracana liczba to liczba wysłanych maili?',
      description: 'Logika: zła zmienna — zwracana jest liczba wszystkich subskrybentów, a nie tych, do których faktycznie poszedł mail. Powinno być recipients.size.',
    },
  ],
} satisfies Task;
