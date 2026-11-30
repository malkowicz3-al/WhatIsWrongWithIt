import code from './go-01.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-01',
  language: 'go',
  title: 'Rejestracja użytkownika',
  summary: 'Serwis rejestruje użytkownika, a handler HTTP zamienia wynik na odpowiedni kod odpowiedzi.',
  code,
  bugs: [
    {
      lines: [7, 9, 12, 15, 17, 25, 27, 29],
      category: 'Clean Code',
      hint: 'Co zwraca Register i jak handler to interpretuje?',
      description: 'Stringi-kody "INVALID"/"EXISTS"/"ERROR"/"OK" zamiast error: literówka w handlerze przejdzie niezauważona, a przyczyna błędu Save ginie. Zwracaj error (var ErrInvalidUser, ErrUserExists) i sprawdzaj w handlerze errors.Is.',
    },
  ],
} satisfies Task;
