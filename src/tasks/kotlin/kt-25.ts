import code from './kt-25.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-25',
  language: 'kotlin',
  title: 'Odnawianie subskrypcji',
  summary: 'Zadanie przechodzi po subskrypcjach do odnowienia, pobiera opłatę od aktywnych i przedłuża je o miesiąc albo oznacza jako zaległe.',
  code,
  bugs: [
    {
      lines: [3, 19, 23],
      category: 'Clean Code',
      hint: 'Jakie wartości może mieć status i kto tego pilnuje?',
      description: 'Stringi zamiast enuma: status jako String ("ACTIVE", "PAST_DUE") — literówka przejdzie kompilację, a lista dozwolonych stanów nie jest nigdzie zapisana. Użyj enum class SubscriptionStatus { ACTIVE, PAST_DUE, CANCELLED }.',
    },
  ],
} satisfies Task;
