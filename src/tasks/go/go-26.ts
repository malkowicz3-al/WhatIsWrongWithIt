import code from './go-26.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-26',
  language: 'go',
  title: 'Wysyłka newslettera',
  summary: 'Sender wysyła nowe wydanie newslettera do subskrybentów.',
  code,
  bugs: [
    {
      lines: [11, 16, 17],
      category: 'wydajność',
      hint: 'Ilu użytkowników trzeba wczytać, żeby znaleźć subskrybentów?',
      description: 'Pobierani są wszyscy użytkownicy, a subskrybenci odfiltrowani w Go. Dodaj do repozytorium zapytanie Subscribers(ctx) z warunkiem w bazie.',
    },
    {
      lines: [19],
      category: 'wydajność',
      hint: 'Czy treść zależy od odbiorcy?',
      description: 'RenderIssue(issue) liczone od nowa dla każdego odbiorcy, choć wynik jest za każdym razem taki sam. Wyrenderuj body raz przed pętlą.',
    },
  ],
} satisfies Task;
