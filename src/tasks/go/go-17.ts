import code from './go-17.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-17',
  language: 'go',
  title: 'Stronicowanie artykułów',
  summary: 'Page zwraca wskazaną stronę listy artykułów, numerując strony od 1, a Teaser skraca tytuł do 40 znaków na potrzeby listy.',
  code,
  bugs: [
    {
      lines: [16],
      category: 'logika',
      hint: 'Od którego elementu zaczyna się strona 1?',
      description: 'Off-by-one: przy numeracji od 1 strona 1 zaczyna się od indeksu size, więc pierwsza strona jest pomijana. Powinno być start := (page - 1) * size.',
    },
    {
      lines: [13, 14],
      category: 'Clean Code',
      hint: 'Skąd się wzięło 100?',
      description: 'Magiczna liczba: limit rozmiaru strony wpisany dwa razy na sztywno. Wynieś do stałej const maxPageSize = 100 (i np. size = min(size, maxPageSize)).',
    },
    {
      lines: [25, 28],
      category: 'semantyka',
      hint: 'Co liczy len na stringu i co tnie a.Title[:40]?',
      description: 'Bajty zamiast znaków: len i indeksowanie stringa działają na bajtach UTF-8, więc tytuł z polskimi znakami zostanie ucięty za wcześnie, a cięcie w środku znaku da niepoprawny UTF-8. Operuj na runach: r := []rune(a.Title); if len(r) <= 40 {...}; string(r[:40]).',
    },
  ],
} satisfies Task;
