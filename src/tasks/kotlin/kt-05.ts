import code from './kt-05.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-05',
  language: 'kotlin',
  title: 'Wysyłka powiadomień',
  summary: 'Serwis wysyła powiadomienia e-mail/SMS/push w coroutines, z ponawianiem i masowym wysyłaniem push.',
  code,
  bugs: [
    {
      lines: [14],
      category: 'współbieżność',
      hint: 'Kto kontroluje czas życia tej coroutine?',
      description: 'GlobalScope.launch nie jest powiązany z cyklem życia beana, błędy giną, nie da się anulować. Użyj własnego CoroutineScope (SupervisorJob) zamykanego w @PreDestroy albo zrób funkcję suspend.',
    },
    {
      lines: [34],
      category: 'współbieżność',
      hint: 'Co robi ten wątek podczas czekania między próbami?',
      description: 'Thread.sleep blokuje wątek dispatchera wewnątrz coroutine. Użyj delay(1000L * (attempt + 1)).',
    },
    {
      lines: [41, 43],
      category: 'logika',
      hint: 'Co faktycznie zwraca broadcast?',
      description: 'async bez await: wynik trySend jest ignorowany, a funkcja zwraca liczbę użytkowników. Zwróć results.awaitAll().count { it }.',
    },
  ],
} satisfies Task;
