import code from './re-05.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-05',
  language: 'react',
  title: 'Koszyk',
  summary: 'Koszyk sklepu: zmiana ilości, dodawanie po dwie sztuki, usuwanie pozycji i suma do zapłaty.',
  code,
  bugs: [
    {
      lines: [15],
      category: 'logika',
      hint: 'Kiedy suma jest przeliczana?',
      description: 'useMemo z pustą tablicą zależności liczy sumę tylko raz — po zmianach koszyka Total się nie zmienia. Dodaj [items].',
    },
    {
      lines: [19, 23, 24],
      category: 'logika',
      hint: 'O ile wzrośnie ilość po kliknięciu „+2”?',
      description: 'setItems(items.map(...)) używa items z bieżącego renderu, więc dwa wywołania pod rząd dają +1 zamiast +2. Użyj updatera: setItems(prev => prev.map(...)).',
    },
    {
      lines: [28, 29],
      category: 'nie działa',
      hint: 'Czy usunięta pozycja znika z ekranu?',
      description: 'splice mutuje tablicę ze stanu, a setItems dostaje tę samą referencję — brak re-renderu. Użyj setItems(prev => prev.filter((_, i) => i !== index)).',
    },
  ],
} satisfies Task;
