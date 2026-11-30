import code from './kt-03.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-03',
  language: 'kotlin',
  title: 'Płatności kartą',
  summary: 'Serwis Spring sumuje kwoty zamówienia, obciąża kartę przez bramkę płatności i zapisuje transakcję.',
  code,
  bugs: [
    {
      lines: [5, 18],
      category: 'logika',
      hint: 'Jakim typem liczymy pieniądze?',
      description: 'Double daje błędy zaokrągleń (0.1 + 0.2 != 0.3). Dla kwot używaj BigDecimal (sumOf { it }) albo groszy w Long.',
    },
    {
      lines: [19],
      category: 'bezpieczeństwo',
      hint: 'Co trafia do logów aplikacji?',
      description: 'Logowanie pełnego numeru karty i CVV łamie PCI DSS. Loguj tylko orderId i ewentualnie ostatnie 4 cyfry karty, CVV nigdy.',
    },
    {
      lines: [25, 26],
      category: 'nie działa',
      hint: 'Co zobaczy klient, gdy bramka płatności rzuci wyjątek?',
      description: 'Wyjątek jest połykany bez logu i zwracany jest success = true. Zaloguj błąd i zwróć success = false (albo przepuść wyjątek do handlera).',
    },
  ],
} satisfies Task;
