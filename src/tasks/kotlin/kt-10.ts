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
      lines: [7, 9, 10, 11, 19, 20, 21],
      category: 'Clean Code',
      hint: 'Co się stanie, gdy ktoś zwróci "NO_FUND" zamiast "NO_FUNDS"?',
      description: 'Stringi-kody zamiast typów: wynik jako "OK"/"BLOCKED"/"NO_FUNDS" — literówka kompiluje się bez błędu, a kompilator nie pilnuje obsłużenia wszystkich przypadków. Zwróć sealed class / enum (np. PaymentResult.Approved, Blocked, InsufficientFunds) i obsłuż go w when.',
    },
    {
      lines: [18],
      category: 'semantyka',
      hint: 'Co się stanie, gdy authorize rzuci wyjątek?',
      description: 'Połknięty wyjątek: runCatching { ... }.getOrDefault("OK") zamienia każdy wyjątek (np. odrzuconą niedodatnią kwotę) w udaną płatność. Nie łap wyjątków walidacji — a jeśli już, mapuj błąd na odmowę, nigdy na "OK".',
    },
  ],
} satisfies Task;
