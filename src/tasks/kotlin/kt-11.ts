import code from './kt-11.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-11',
  language: 'kotlin',
  title: 'Raport sprzedaży',
  summary: 'Serwis coroutines pobiera sprzedaż i zwroty z zewnętrznych usług, liczy zamówienia i zapisuje dzienny raport.',
  code,
  bugs: [
    {
      lines: [16, 17],
      category: 'wydajność',
      hint: 'Czy te dwa zapytania wykonują się równolegle?',
      description: 'async { ... }.await() od razu czeka, więc wywołania idą po kolei. Uruchom oba async, a await wywołaj dopiero przy budowaniu raportu.',
    },
    {
      lines: [22, 25],
      category: 'współbieżność',
      hint: 'Ile korutyn naraz modyfikuje count i na jakim dispatcherze?',
      description: 'count += z wielu korutyn na Dispatchers.Default to wyścig i gubione wartości. Zwracaj wyniki z async i zsumuj awaitAll().sum().',
    },
    {
      lines: [33],
      category: 'współbieżność',
      hint: 'Co robi runBlocking wewnątrz funkcji suspend?',
      description: 'runBlocking blokuje bieżący wątek i może zakleszczyć dispatcher. Użyj withContext(Dispatchers.IO) { reports.save(...) }.',
    },
  ],
} satisfies Task;
