import code from './kt-09.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-09',
  language: 'kotlin',
  title: 'Logowanie zdarzeń',
  summary: 'Logger zapisuje zdarzenia z poziomem i czasem do konsoli albo do pliku; audyt kasy używa go do logowania płatności i zamówień.',
  code,
  bugs: [
    {
      lines: [10, 18, 19],
      category: 'Clean Code',
      hint: 'Co oznacza wywołanie log("...", true, false)?',
      description: 'Flagi Boolean w parametrach: wywołanie jest nieczytelne, a metoda łączy dwie decyzje (poziom i cel). Rozdziel na error(...) / info(...) albo użyj enumów Level i Target zamiast dwóch Booleanów.',
    },
  ],
} satisfies Task;
