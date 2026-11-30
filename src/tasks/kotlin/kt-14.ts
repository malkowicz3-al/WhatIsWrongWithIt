import code from './kt-14.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-14',
  language: 'kotlin',
  title: 'Koszyk zakupowy',
  summary: 'Koszyk pozwala dodawać i usuwać pozycje, a po każdej zmianie przelicza sumę z rabatem za duże zakupy.',
  code,
  bugs: [
    {
      lines: [12, 13, 18, 19],
      category: 'DRY',
      hint: 'Czym różni się przeliczanie sumy w add i remove?',
      description: 'DRY: liczenie sumy i rabatu jest skopiowane w dwóch metodach — zmiana zasad rabatu wymaga poprawek w obu miejscach. Zrób total jako właściwość liczoną (val total get() = ...) albo jedną prywatną funkcję recalculate().',
    },
  ],
} satisfies Task;
