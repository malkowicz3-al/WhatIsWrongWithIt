import code from './kt-03.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-03',
  language: 'kotlin',
  title: 'Kalkulator faktury',
  summary: 'Klasa liczy kwotę brutto i VAT faktury, termin płatności oraz sprawdza, czy faktura jest na dziś przeterminowana.',
  code,
  bugs: [
    {
      lines: [12, 14, 16],
      category: 'Clean Code',
      hint: 'Co oznaczają 1.23, 0.23 i 14?',
      description: 'Magiczne liczby: stawka VAT i termin płatności są wpisane na sztywno, a stawka występuje w dwóch postaciach (1.23 i 0.23) — przy zmianie łatwo poprawić tylko jedną. Wynieś do stałych VAT_RATE i PAYMENT_TERM_DAYS, a brutto licz jako net + vat(invoice).',
    },
    {
      lines: [10, 18],
      category: 'semantyka',
      hint: 'Kiedy liczona jest wartość today?',
      description: 'Wartość liczona raz: inicjalizator właściwości wykonuje się tylko przy tworzeniu obiektu, więc today to data utworzenia kalkulatora — w długo działającej aplikacji isOverdue porównuje z przestarzałą datą. Przyjmuj today jako parametr (albo wstrzyknięty Clock) zamiast trzymać go w polu.',
    },
  ],
} satisfies Task;
