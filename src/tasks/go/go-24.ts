import code from './go-24.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-24',
  language: 'go',
  title: 'Dziennik audytu',
  summary: 'Logger zapisuje w dzienniku audytu, kto i jaką akcję wykonał.',
  code,
  bugs: [
    {
      lines: [20],
      category: 'KISS',
      hint: 'Czy else jest tu potrzebny?',
      description: 'KISS: else po return tylko dodaje wcięcie. Po if userID == "" { return ErrMissingUser } szczęśliwa ścieżka może iść bez else.',
    },
    {
      lines: [22, 23],
      category: 'Clean Code',
      hint: 'Co zobaczy wywołujący, gdy zapis do magazynu się nie uda?',
      description: 'Zignorowany błąd (_ =): Record zwraca nil, nawet gdy wpis audytu nie został zapisany. Zwróć wynik: return l.Append(event).',
    },
    {
      lines: [15],
      category: 'semantyka',
      hint: 'Jakie publiczne metody ma Logger?',
      description: 'Embedding jako dziedziczenie: osadzony EventStore promuje Append i DeleteBefore, więc każdy użytkownik Loggera może skasować dziennik audytu albo dopisać zdarzenie z pominięciem walidacji Record. Trzymaj magazyn w nieeksportowanym polu: type Logger struct{ store EventStore }.',
    },
  ],
} satisfies Task;
