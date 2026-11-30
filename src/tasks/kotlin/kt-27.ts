import code from './kt-27.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-27',
  language: 'kotlin',
  title: 'Stronicowanie artykułów',
  summary: 'Serwis zwraca wybraną stronę artykułów (strony numerowane od 1) wraz z aktualną łączną liczbą stron.',
  code,
  bugs: [
    {
      lines: [14],
      category: 'logika',
      hint: 'Jakie artykuły dostanie użytkownik na stronie 1?',
      description: 'Logika (off-by-one): przy stronach numerowanych od 1 offset page * size pomija pierwszą stronę. Powinno być (page - 1) * size.',
    },
    {
      lines: [15],
      category: 'logika',
      hint: 'Ile stron wyjdzie dla 25 artykułów po 10 na stronę?',
      description: 'Logika: dzielenie całkowite obcina resztę — 25 / 10 = 2, więc ostatnia niepełna strona znika. Zaokrąglij w górę: (count + size - 1) / size.',
    },
    {
      lines: [10],
      category: 'semantyka',
      hint: 'Kiedy liczony jest articleCount?',
      description: 'lazy dla zmiennej wartości: by lazy wylicza count() raz na całe życie obiektu, więc dodane i usunięte artykuły nie zmieniają liczby stron. Wołaj articles.count() przy każdym wywołaniu page.',
    },
  ],
} satisfies Task;
