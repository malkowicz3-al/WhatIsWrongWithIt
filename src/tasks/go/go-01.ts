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
      lines: [10, 13, 16, 19, 21, 29, 31, 33],
      category: 'Clean Code',
      hint: 'Co zwraca Register i jak handler to interpretuje?',
      description: 'Stringi-kody "INVALID"/"EXISTS"/"ERROR"/"OK" zamiast error: literówka w handlerze przejdzie niezauważona, a przyczyna błędu Save ginie. Zwracaj error (var ErrInvalidUser, ErrUserExists) i sprawdzaj w handlerze errors.Is.',
    },
    {
      lines: [11],
      category: 'semantyka',
      hint: 'Co dzieje się z wynikiem strings.ToLower?',
      description: 'Zignorowany wynik funkcji: stringi w Go są niemutowalne, strings.ToLower zwraca nowy string, a u.Email zostaje bez zmian — "Ala@x.pl" i "ala@x.pl" to dwa różne konta. Przypisz wynik: u.Email = strings.ToLower(u.Email).',
    },
  ],
} satisfies Task;
