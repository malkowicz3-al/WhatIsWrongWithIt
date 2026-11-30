import code from './go-05.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-05',
  language: 'go',
  title: 'Katalog produktów',
  summary: 'Serwis zwraca stronę aktywnych produktów z kategorii i liczy produkty w kategoriach.',
  code,
  bugs: [
    {
      lines: [21, 33],
      category: 'wydajność',
      hint: 'Ile wierszy pobiera zapytanie, a ile jest potrzebnych?',
      description: 'Pobierana jest cała tabela i filtrowana w Go. Przenieś warunek i stronicowanie do SQL: WHERE active AND category = $1 LIMIT $2 OFFSET $3.',
    },
    {
      lines: [46],
      category: 'nie działa',
      hint: 'Co się stanie dla strony dalej niż ostatnia?',
      description: 'Gdy start > len(matched), matched[start:end] powoduje panic: slice bounds out of range. Zwróć pusty wynik, jeśli start >= len(matched) (albo stronicuj w SQL).',
    },
    {
      lines: [50, 52],
      category: 'nie działa',
      hint: 'Czym jest zainicjalizowana mapa counts?',
      description: 'Zapis do nil mapy kończy się panic: assignment to entry in nil map. Użyj counts := make(map[string]int).',
    },
  ],
} satisfies Task;
