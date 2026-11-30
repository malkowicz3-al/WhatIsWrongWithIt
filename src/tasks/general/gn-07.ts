import code from './gn-07.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-07',
  language: 'general',
  title: 'Import produktów z CSV',
  summary: 'Parser zamienia linie pliku CSV (pierwsza linia to nagłówek) na listę słowników, a import loguje, ile wierszy wczytano.',
  code,
  bugs: [
    {
      lines: [3, 17],
      category: 'semantyka',
      hint: 'Ile linii ma lista wywołującego po parsowaniu?',
      description: 'Mutowanie argumentu wejściowego: lines.pop(0) usuwa nagłówek z listy wywołującego — log w import_products liczy już o jedną linię za mało. Nie zmieniaj wejścia: header = lines[0], iteruj po lines od indeksu 1.',
    },
    {
      lines: [6, 7, 8],
      category: 'Clean Code',
      hint: 'Co znaczą l, v i r?',
      description: 'Złe nazwy: jednoliterowe l, v, r nic nie mówią. Użyj line, values, row.',
    },
    {
      lines: [10],
      category: 'logika',
      hint: 'Co, jeśli wiersz ma mniej pól niż nagłówek albo jest pusty?',
      description: 'Nieobsłużony przypadek brzegowy: pusta linia (np. na końcu pliku) lub wiersz z mniejszą liczbą pól powoduje wyjście poza zakres v[i]. Pomijaj puste linie i sprawdzaj liczbę pól (błąd z numerem wiersza).',
    },
  ],
} satisfies Task;
