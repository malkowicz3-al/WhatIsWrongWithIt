import code from './go-12.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-12',
  language: 'go',
  title: 'Cena końcowa produktu',
  summary: 'FinalPrice liczy cenę po rabatach, a ClearancePrice podaje cenę wyprzedażową.',
  code,
  bugs: [
    {
      lines: [13, 25],
      category: 'Clean Code',
      hint: 'Co znaczy FinalPrice(p, false, true) bez zaglądania do definicji?',
      description: 'Flagi bool w parametrach: wywołanie FinalPrice(p, false, true) jest nieczytelne, a każdy nowy rabat to kolejny bool. Przekaż listę rabatów (np. FinalPrice(p, ClearanceDiscount)) albo zrób osobne, nazwane funkcje.',
    },
  ],
} satisfies Task;
