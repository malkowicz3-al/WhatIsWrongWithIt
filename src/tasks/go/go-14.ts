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
      lines: [15],
      category: 'SOLID',
      hint: 'Skąd serwis bierze mailera i jak to przetestować?',
      description: 'DIP: serwis sam tworzy konkretny SMTP mailer z adresem na sztywno (do tego w każdej iteracji). Wstrzyknij interfejs Mailer jako pole WelcomeService, tworzone raz przy starcie aplikacji.',
    },
    {
      lines: [11],
      category: 'wydajność',
      hint: 'Ile zapytań idzie do repozytorium przy 500 użytkownikach?',
      description: 'Zapytanie w pętli (N+1): osobny Get dla każdego ID. Pobierz użytkowników jednym wywołaniem, np. s.users.GetMany(userIDs), i iteruj po wyniku.',
    },
    {
      lines: [19],
      category: 'semantyka',
      hint: 'Jak długa jest ta pauza?',
      description: 'Jednostka time.Duration: time.Sleep(200) to 200 nanosekund, więc dławienie wysyłki nie działa. Napisz time.Sleep(200 * time.Millisecond).',
    },
  ],
} satisfies Task;
