import code from './re-04.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-04',
  language: 'react',
  title: 'Wyszukiwarka produktów',
  summary: 'Pole wyszukiwania, które po każdej zmianie frazy pobiera pasujące produkty z API i wyświetla listę.',
  code,
  bugs: [
    {
      lines: [14],
      category: 'nie działa',
      hint: 'Co zwraca funkcja przekazana do useEffect?',
      description: 'Funkcja async zwraca Promise, a useEffect oczekuje funkcji cleanup albo undefined (TS zgłasza błąd, React ostrzega). Zdefiniuj async funkcję wewnątrz efektu i ją wywołaj.',
    },
    {
      lines: [23],
      category: 'współbieżność',
      hint: 'Wpisz szybko „lap”, „lapt”, „laptop” — która odpowiedź wygra?',
      description: 'Starsze, wolniejsze odpowiedzi mogą nadpisać wyniki nowszej frazy. Użyj AbortController (abort w cleanupie) albo flagi ignore ustawianej w cleanupie.',
    },
    {
      lines: [21],
      category: 'logika',
      hint: 'Wyszukaj „R&D” albo „C#”.',
      description: 'Fraza wklejona do URL bez kodowania — & i # psują zapytanie i pozwalają dopisać parametry. Użyj encodeURIComponent(query) albo URLSearchParams.',
    },
  ],
} satisfies Task;
