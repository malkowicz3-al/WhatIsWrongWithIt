import code from './kt-14.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-14',
  language: 'kotlin',
  title: 'Koszyk zakupowy',
  summary: 'Koszyk klienta sklepu internetowego pozwala dodawać i usuwać pozycje, a po każdej zmianie przelicza sumę z rabatem za duże zakupy.',
  code,
  bugs: [
    {
      lines: [12, 13, 18, 19],
      category: 'DRY',
      hint: 'Czym różni się przeliczanie sumy w add i remove?',
      description: 'DRY: liczenie sumy i rabatu jest skopiowane w dwóch metodach — zmiana zasad rabatu wymaga poprawek w obu miejscach. Zrób total jako właściwość liczoną (val total get() = ...) albo jedną prywatną funkcję recalculate().',
    },
    {
      lines: [5],
      category: 'semantyka',
      hint: 'Ile koszyków istnieje w aplikacji?',
      description: 'Singleton ze stanem per użytkownik: object Cart to jedna instancja na całą aplikację, więc wszyscy klienci dzielą ten sam koszyk (i ścigają się przy równoległych żądaniach). Koszyk ma być zwykłą klasą — osobna instancja na klienta/sesję.',
    },
  ],
} satisfies Task;
