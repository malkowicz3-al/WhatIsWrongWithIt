import code from './kt-03.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-03',
  language: 'kotlin',
  title: 'Kalkulator faktury',
  summary: 'Klasa liczy kwotę brutto i VAT faktury, termin płatności oraz sprawdza, czy faktura jest przeterminowana.',
  code,
  bugs: [
    {
      lines: [11, 13, 15],
      category: 'Clean Code',
      hint: 'Co oznaczają 1.23, 0.23 i 14?',
      description: 'Magiczne liczby: stawka VAT i termin płatności są wpisane na sztywno, a stawka występuje w dwóch postaciach (1.23 i 0.23) — przy zmianie łatwo poprawić tylko jedną. Wynieś do stałych VAT_RATE i PAYMENT_TERM_DAYS, a brutto licz jako net + vat(invoice).',
    },
  ],
} satisfies Task;
