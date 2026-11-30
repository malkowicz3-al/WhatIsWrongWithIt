import code from './go-12.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-12',
  language: 'go',
  title: 'Cena końcowa produktu',
  summary: 'NewProduct tworzy produkt, FinalPrice liczy cenę po rabatach, a ClearancePrice podaje cenę wyprzedażową.',
  code,
  bugs: [
    {
      lines: [22, 34],
      category: 'Clean Code',
      hint: 'Co znaczy FinalPrice(p, false, true) bez zaglądania do definicji?',
      description: 'Flagi bool w parametrach: wywołanie FinalPrice(p, false, true) jest nieczytelne, a każdy nowy rabat to kolejny bool. Przekaż listę rabatów (np. FinalPrice(p, ClearanceDiscount)) albo zrób osobne, nazwane funkcje.',
    },
    {
      lines: [11, 12],
      category: 'semantyka',
      hint: 'Czy da się stworzyć Product z pominięciem NewProduct?',
      description: 'Enkapsulacja: konstruktor waliduje nazwę i cenę, ale pola są eksportowane — Product{PriceCents: -500} albo p.PriceCents = 0 omija walidację. Zrób pola nieeksportowane (name, priceCents) z getterami, by NewProduct był jedyną drogą utworzenia.',
    },
  ],
} satisfies Task;
