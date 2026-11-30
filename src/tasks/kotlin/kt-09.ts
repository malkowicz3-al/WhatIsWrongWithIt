import code from './kt-09.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-09',
  language: 'kotlin',
  title: 'Logowanie zdarzeń',
  summary: 'Logger zapisuje zdarzenia z poziomem i czasem do konsoli albo do pliku; audyt kasy loguje nieudane płatności i złożone zamówienia.',
  code,
  bugs: [
    {
      lines: [10, 18, 19],
      category: 'Clean Code',
      hint: 'Co oznacza wywołanie log("...", true, false)?',
      description: 'Flagi Boolean w parametrach: wywołanie jest nieczytelne, a metoda łączy dwie decyzje (poziom i cel). Rozdziel na error(...) / info(...) albo użyj enumów Level i Target zamiast dwóch Booleanów.',
    },
    {
      lines: [5, 17],
      category: 'semantyka',
      hint: 'Czy audyt kasy naprawdę JEST loggerem?',
      description: 'Dziedziczenie zamiast kompozycji: CheckoutAudit dziedziczy po EventLogger tylko po to, by użyć log — relacja „jest” nie zachodzi, audyt wystawia publicznie ogólne log(...), a klasa bazowa musi być open. Przyjmij EventLogger w konstruktorze (kompozycja), jak każdą inną zależność.',
    },
  ],
} satisfies Task;
