import code from './kt-10.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-10',
  language: 'kotlin',
  title: 'Autoryzacja płatności',
  summary: 'Serwis sprawdza, czy z konta można zapłacić daną kwotę, a kontroler kasy zamienia wynik na komunikat dla klienta.',
  code,
  bugs: [
    {
      lines: [7, 8, 9, 10, 17, 18, 19, 20],
      category: 'Clean Code',
      hint: 'Co się stanie, gdy ktoś zwróci "NO_FUND" zamiast "NO_FUNDS"?',
      description: 'Stringi-kody zamiast typów: wynik jako "OK"/"BLOCKED"/"NO_FUNDS" — literówka kompiluje się bez błędu, a kompilator nie pilnuje obsłużenia wszystkich przypadków. Zwróć sealed class / enum (np. PaymentResult.Approved, Blocked, InsufficientFunds) i obsłuż go w when.',
    },
  ],
} satisfies Task;
