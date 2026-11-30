import code from './go-30.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-30',
  language: 'go',
  title: 'Zgłoszenie do supportu',
  summary: 'Handler HTTP przyjmuje zgłoszenie od klienta i zapisuje je w bazie.',
  code,
  bugs: [
    {
      lines: [16, 23, 24, 28, 29, 30],
      category: 'SOLID',
      hint: 'Ile odpowiedzialności ma ten handler?',
      description: 'SRP: handler jednocześnie obsługuje HTTP, reguły biznesowe zgłoszenia i SQL. Przenieś walidację do TicketService, a zapis do repozytorium; handler niech tylko dekoduje żądanie i mapuje błędy na statusy.',
    },
    {
      lines: [20, 21, 22],
      category: 'logika',
      hint: 'Co dzieje się po wysłaniu odpowiedzi 400?',
      description: 'Brak return po http.Error — przy złym JSON-ie handler działa dalej, waliduje pusty Ticket i próbuje pisać drugą odpowiedź. Dodaj return po http.Error.',
    },
    {
      lines: [13],
      category: 'semantyka',
      hint: 'Które pola Ticket wypełni json.Decode?',
      description: 'Nieeksportowane pole a JSON: encoding/json widzi tylko pola eksportowane, więc body jest zawsze puste mimo tagu i treść zgłoszenia nie trafia do bazy. Zmień na Body string `json:"body"`.',
    },
  ],
} satisfies Task;
