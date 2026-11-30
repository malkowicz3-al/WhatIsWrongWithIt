import code from './kt-10.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-10',
  language: 'kotlin',
  title: 'Stronicowanie artykułów',
  summary: 'Repozytorium i serwis zwracają stronę artykułów od najnowszych wraz z liczbą stron.',
  code,
  bugs: [
    {
      lines: [26],
      category: 'logika',
      hint: 'Od którego artykułu zaczyna się strona 0?',
      description: 'Offset przesunięty o 1, pierwszy artykuł każdej strony jest pomijany. Powinno być page * size.',
    },
    {
      lines: [27],
      category: 'logika',
      hint: 'Ile stron jest dla 45 artykułów po 20 na stronę?',
      description: 'Dzielenie całkowite zaokrągla w dół, więc ostatnia niepełna strona znika. Użyj (count + size - 1) / size.',
    },
    {
      lines: [38],
      category: 'bezpieczeństwo',
      hint: 'Co się stanie przy size=0 albo size=1000000?',
      description: 'Brak walidacji rozmiaru strony: 0 daje dzielenie przez zero, ogromna wartość wczytuje całą tabelę (DoS). Ogranicz np. size.coerceIn(1, 100) albo @Min/@Max.',
    },
  ],
} satisfies Task;
