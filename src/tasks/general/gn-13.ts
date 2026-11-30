import code from './gn-13.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-13',
  language: 'general',
  title: 'Powiadomienia o zamówieniach',
  summary: 'Sklep wysyła klientowi e-mail po wysłaniu lub anulowaniu zamówienia; przy wysyłce zamówienia odnotowuje w logu, jeśli powiadomienie się nie udało.',
  code,
  bugs: [
    {
      lines: [3],
      category: 'SOLID',
      hint: 'Jak przetestować tę klasę bez serwera pocztowego?',
      description: 'DIP: OrderNotifier sam tworzy konkretny SmtpMailer z zaszytym adresem — nie da się podmienić wysyłki (testy, inny dostawca). Przyjmij abstrakcję Mailer w konstruktorze.',
    },
    {
      lines: [7, 8, 13, 14],
      category: 'DRY',
      hint: 'Czym różnią się te dwie metody?',
      description: 'Duplikacja: budowanie powitania i treści jest skopiowane w obu metodach, różni się tylko słowem "shipped"/"cancelled". Wydziel wspólną metodę, np. _notify(order, subject, action).',
    },
    {
      lines: [9, 15, 19, 20],
      category: 'semantyka',
      hint: 'Co ship musi wiedzieć o sposobie wysyłki maila?',
      description: 'Przeciekająca abstrakcja: notifier zwraca surową odpowiedź SMTP, a ship sprawdza kod "250" — logika zamówień zna szczegóły protokołu pocztowego. Notifier powinien zwracać sukces/porażkę (bool) albo rzucać własny wyjątek NotificationFailed.',
    },
  ],
} satisfies Task;
