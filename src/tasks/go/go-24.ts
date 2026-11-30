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
      lines: [15],
      category: 'KISS',
      hint: 'Czy else jest tu potrzebny?',
      description: 'KISS: else po return tylko dodaje wcięcie. Po if userID == "" { return ErrMissingUser } szczęśliwa ścieżka może iść bez else.',
    },
    {
      lines: [17, 18],
      category: 'Clean Code',
      hint: 'Co zobaczy wywołujący, gdy zapis do magazynu się nie uda?',
      description: 'Zignorowany błąd (_ =): Record zwraca nil, nawet gdy wpis audytu nie został zapisany. Zwróć wynik: return l.store.Append(event).',
    },
  ],
} satisfies Task;
