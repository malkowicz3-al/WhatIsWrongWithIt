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
    {
      lines: [26],
      category: 'semantyka',
      hint: 'Jaki typ ma sum / len(players)?',
      description: 'Dzielenie całkowite: sum / len(players) liczone jest na int i obcinane, dopiero wynik zamieniany na float64 — średnia 7.9 staje się 7. Konwertuj przed dzieleniem: float64(sum) / float64(len(players)).',
    },
  ],
} satisfies Task;
