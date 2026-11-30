import code from './kt-19.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-19',
  language: 'kotlin',
  title: 'Raport czasów odpowiedzi',
  summary: 'Raport z logów żądań zwraca endpointy z czasem odpowiedzi powyżej średniej oraz maksymalny czas dla każdego endpointu.',
  code,
  bugs: [
    {
      lines: [7, 8],
      category: 'wydajność',
      hint: 'Ile razy liczona jest średnia?',
      description: 'Wydajność: średnia ze wszystkich logów jest liczona od nowa w każdej iteracji pętli — O(n²). Policz ją raz przed pętlą: val average = logs.map { it.durationMs }.average().',
    },
    {
      lines: [22],
      category: 'semantyka',
      hint: 'Do kogo należy cache?',
      description: 'Współdzielony stan w companion object: cachedMax jest jeden dla wszystkich instancji LatencyReport, więc drugi raport (z innymi logami) zwraca maksima z pierwszego. Cache powinien być polem instancji, np. private val maxByEndpoint by lazy { ... }.',
    },
  ],
} satisfies Task;
