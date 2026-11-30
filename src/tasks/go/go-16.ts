import code from './go-16.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-16',
  language: 'go',
  title: 'Gracze powyżej średniej',
  summary: 'AboveAverage zwraca graczy, których wynik jest wyższy niż średnia wszystkich.',
  code,
  bugs: [
    {
      lines: [11],
      category: 'wydajność',
      hint: 'Ile razy liczona jest średnia?',
      description: 'Średnia liczona od nowa w każdej iteracji — O(n²) dla wartości, która się nie zmienia. Policz avg := average(players) raz przed pętlą.',
    },
  ],
} satisfies Task;
