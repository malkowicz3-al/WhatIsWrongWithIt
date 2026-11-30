import code from './go-12.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-12',
  language: 'go',
  title: 'Rejestracja użytkownika',
  summary: 'Handler HTTP przyjmuje e-mail i hasło, hashuje hasło i zapisuje nowego użytkownika w bazie.',
  code,
  bugs: [
    {
      lines: [28],
      category: 'bezpieczeństwo',
      hint: 'Co dokładnie trafia do logów?',
      description: '%+v wypisuje całą strukturę razem z hasłem w jawnym tekście. Loguj tylko e-mail (albo nic).',
    },
    {
      lines: [36],
      category: 'logika',
      hint: 'Czy GenerateFromPassword może się nie udać?',
      description: 'Błąd bcrypt jest ignorowany — np. dla hasła dłuższego niż 72 bajty hash jest pusty i taki trafia do bazy. Sprawdź err i zwróć 400/500.',
    },
    {
      lines: [41],
      category: 'nie działa',
      hint: 'Jaki status dostanie klient, gdy INSERT się nie uda?',
      description: 'Po błędzie zapisu (np. duplikat e-maila) handler tylko loguje i zwraca 201 Created. Odpowiedz błędem (409/500) i zrób return.',
    },
  ],
} satisfies Task;
