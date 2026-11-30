import code from './kt-23.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-23',
  language: 'kotlin',
  title: 'Tabela wyników',
  summary: 'Tabela wyników zwraca najlepszych graczy (każdy z najlepszym wynikiem, bez zbanowanych) oraz nowych graczy z dzisiejszych wyników.',
  code,
  bugs: [
    {
      lines: [15],
      category: 'logika',
      hint: 'Czy top zwraca najlepszych, czy najsłabszych graczy?',
      description: 'Logika: sortowanie rosnąco, więc take(limit) bierze graczy z NAJNIŻSZYM wynikiem. Powinno być sortedByDescending { it.points }.',
    },
    {
      lines: [18, 19, 21],
      category: 'wydajność',
      hint: 'Ile kosztuje contains na liście przy każdym wyniku?',
      description: 'Wydajność: contains na listach w pętli to O(n·m), a ręczna deduplikacja komplikuje kod. Zamień known na Set i napisz: today.map { it.player }.distinct().filter { it !in knownSet }.',
    },
    {
      lines: [4],
      category: 'semantyka',
      hint: 'Ile razy powstaje zbiór bannedPlayers?',
      description: 'Getter zamiast pola: get() = mutableSetOf() tworzy nowy, pusty zbiór przy każdym odczycie — ban dodaje gracza do zbioru, który od razu ginie, a top zawsze widzi pusty. Użyj pola z inicjalizatorem: private val bannedPlayers = mutableSetOf<String>().',
    },
  ],
} satisfies Task;
