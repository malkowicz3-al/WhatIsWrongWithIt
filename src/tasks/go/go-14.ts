import code from './go-14.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-14',
  language: 'go',
  title: 'Mail powitalny',
  summary: 'WelcomeService wysyła mail powitalny do listy nowo zarejestrowanych użytkowników.',
  code,
  bugs: [
    {
      lines: [13],
      category: 'SOLID',
      hint: 'Skąd serwis bierze mailera i jak to przetestować?',
      description: 'DIP: serwis sam tworzy konkretny SMTP mailer z adresem na sztywno (do tego w każdej iteracji). Wstrzyknij interfejs Mailer jako pole WelcomeService, tworzone raz przy starcie aplikacji.',
    },
    {
      lines: [9],
      category: 'wydajność',
      hint: 'Ile zapytań idzie do repozytorium przy 500 użytkownikach?',
      description: 'Zapytanie w pętli (N+1): osobny Get dla każdego ID. Pobierz użytkowników jednym wywołaniem, np. s.users.GetMany(userIDs), i iteruj po wyniku.',
    },
  ],
} satisfies Task;
