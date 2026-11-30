import code from './gn-15.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-15',
  language: 'general',
  title: 'Trasy robota magazynowego',
  summary: 'Mapa magazynu to siatka z zablokowanymi polami; robot jeździ tylko w prawo i w dół, a funkcja liczy, iloma trasami dojedzie z danego pola do prawego dolnego rogu.',
  code,
  bugs: [
    {
      lines: [10],
      category: 'semantyka',
      hint: 'Ile różnych list wierszy powstaje?',
      description: 'Aliasowanie: każdy wiersz siatki to ta sama lista empty_row, więc block(row, col) blokuje całą kolumnę we wszystkich wierszach. Twórz nową listę dla każdego wiersza (pętla wewnątrz pętli po wierszach).',
    },
    {
      lines: [21],
      category: 'logika',
      hint: 'Czy ten warunek może być kiedykolwiek spełniony?',
      description: 'Zły warunek stopu rekurencji: wcześniejszy warunek odrzuca row >= self._rows, więc row == self._rows nigdy nie zajdzie i funkcja zawsze zwraca 0. Celem jest ostatnie pole: row == self._rows - 1 and col == self._cols - 1.',
    },
    {
      lines: [23],
      category: 'wydajność',
      hint: 'Ile razy liczona jest liczba tras dla tego samego pola?',
      description: 'Rekurencja bez memoizacji: te same pola są liczone wielokrotnie — koszt wykładniczy. Zapamiętuj wynik dla (row, col) w mapie albo licz programowaniem dynamicznym od prawego dolnego rogu — O(rows × cols).',
    },
  ],
} satisfies Task;
