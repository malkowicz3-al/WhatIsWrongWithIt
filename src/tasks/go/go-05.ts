import code from './go-05.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-05',
  language: 'go',
  title: 'Suma koszyka',
  summary: 'Koszyk pozwala zmienić ilość produktu, liczy łączną wartość pozycji i daje rabat przy dużym zamówieniu.',
  code,
  bugs: [
    {
      lines: [24, 25],
      category: 'Clean Code',
      hint: 'Co oznaczają 50000 i 95?',
      description: 'Magiczne liczby: próg rabatu i procent wpisane na sztywno. Wynieś do nazwanych stałych, np. const discountThresholdCents = 50000; const discountPercent = 5.',
    },
    {
      lines: [22],
      category: 'logika',
      hint: 'Ile kosztują 3 sztuki tego samego produktu?',
      description: 'Pominięta ilość — każda pozycja liczona jest jak 1 sztuka. Powinno być total += it.PriceCents * int64(it.Quantity).',
    },
    {
      lines: [12, 14],
      category: 'semantyka',
      hint: 'Co zmienia it.Quantity = qty?',
      description: 'Modyfikacja kopii w range: it to kopia elementu, więc zmiana ilości nie trafia do c.Items. Iteruj po indeksie: for i := range c.Items { if c.Items[i].SKU == sku { c.Items[i].Quantity = qty } }.',
    },
  ],
} satisfies Task;
