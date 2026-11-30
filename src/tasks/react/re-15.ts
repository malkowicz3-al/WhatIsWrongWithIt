import code from './re-15.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-15',
  language: 'react',
  title: 'Tabela wyników',
  summary: 'Komponent pokazuje podium — trzech graczy z najwyższym wynikiem.',
  code,
  bugs: [
    {
      lines: [10],
      category: 'logika',
      hint: 'Co sort() robi z tablicą players?',
      description: 'Logika: sort() sortuje w miejscu tablicę z propsów — mutuje dane rodzica, który może używać ich w innej kolejności. Posortuj kopię: [...players].sort(byScore) albo players.toSorted(byScore).',
    },
    {
      lines: [7],
      category: 'logika',
      hint: 'Kto trafi na podium?',
      description: 'Logika: komparator sortuje rosnąco, więc na podium trafiają trzej najsłabsi gracze. Dla rankingu potrzebne b.score - a.score.',
    },
  ],
} satisfies Task;
