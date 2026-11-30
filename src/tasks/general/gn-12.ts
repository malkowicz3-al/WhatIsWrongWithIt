import code from './gn-12.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-12',
  language: 'general',
  title: 'Stan magazynowy sklepów',
  summary: 'Sieć otwiera nowe sklepy z domyślnym stanem magazynowym, rejestruje sprzedaż i zestawia listę dostarczonych produktów w kolejności dostaw.',
  code,
  bugs: [
    {
      lines: [4],
      category: 'semantyka',
      hint: 'Ile słowników stock istnieje po otwarciu trzech sklepów?',
      description: 'Aliasowanie: każdy sklep dostaje referencję do tego samego słownika DEFAULT_STOCK — sprzedaż w jednym sklepie zmienia stan wszystkich i wartości domyślne. Daj każdemu sklepowi kopię: copy(DEFAULT_STOCK).',
    },
    {
      lines: [16],
      category: 'wydajność',
      hint: 'Ile kosztuje "not in" na liście?',
      description: 'Wyszukiwanie liniowe w pętli: sprawdzenie "not in result" na liście jest O(n), więc całość O(n²). Trzymaj pomocniczy zbiór seen do sprawdzania, a listę tylko do zachowania kolejności.',
    },
  ],
} satisfies Task;
