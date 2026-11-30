import code from './kt-15.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-15',
  language: 'kotlin',
  title: 'Rejestracja konta',
  summary: 'Serwis i kontroler Spring rejestrują nowe konto użytkownika i wysyłają e-mail powitalny.',
  code,
  bugs: [
    {
      lines: [29],
      category: 'logika',
      hint: 'Czy "Jan@Example.com" i "jan@example.com" to różne konta?',
      description: 'Unikalność sprawdzana na surowym e-mailu, a zapisywany jest znormalizowany, więc da się założyć duplikat. Normalizuj przed existsByEmail.',
    },
    {
      lines: [31],
      category: 'bezpieczeństwo',
      hint: 'W jakiej postaci hasło trafia do bazy?',
      description: 'Hasło zapisywane jawnym tekstem. Hashuj je PasswordEncoderem (BCrypt/Argon2): encoder.encode(request.password).',
    },
    {
      lines: [41],
      category: 'nie działa',
      hint: 'Czy adnotacje @Email i @Size zostaną sprawdzone?',
      description: 'Bez @Valid przy @RequestBody walidacja Bean Validation się nie uruchamia. Dodaj @Valid @RequestBody.',
    },
    {
      lines: [43],
      category: 'bezpieczeństwo',
      hint: 'Co zawiera odpowiedź JSON po rejestracji?',
      description: 'Zwracana jest encja razem z polem password. Zwróć DTO bez hasła, np. UserResponse(id, email).',
    },
  ],
} satisfies Task;
