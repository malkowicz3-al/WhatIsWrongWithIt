import code from './kt-25.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-25',
  language: 'kotlin',
  title: 'Odnawianie subskrypcji',
  summary: 'Zadanie przechodzi po subskrypcjach do odnowienia, pobiera opłatę od aktywnych (ponawiając nieudaną próbę) i przedłuża je o miesiąc albo oznacza jako zaległe.',
  code,
  bugs: [
    {
      lines: [6, 22, 26],
      category: 'Clean Code',
      hint: 'Jakie wartości może mieć status i kto tego pilnuje?',
      description: 'Stringi zamiast enuma: status jako String ("ACTIVE", "PAST_DUE") — literówka przejdzie kompilację, a lista dozwolonych stanów nie jest nigdzie zapisana. Użyj enum class SubscriptionStatus { ACTIVE, PAST_DUE, CANCELLED }.',
    },
    {
      lines: [35],
      category: 'semantyka',
      hint: 'W jakich jednostkach Thread.sleep przyjmuje czas?',
      description: 'Złe jednostki: Thread.sleep przyjmuje milisekundy, więc RETRY_DELAY_SECONDS = 30 daje 30 ms, a nie 30 s — ponowienia lecą praktycznie natychmiast. Przelicz: Thread.sleep(Duration.ofSeconds(RETRY_DELAY_SECONDS).toMillis()).',
    },
  ],
} satisfies Task;
