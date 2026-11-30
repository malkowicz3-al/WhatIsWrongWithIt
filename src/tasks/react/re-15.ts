import code from './re-15.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-15',
  language: 'react',
  title: 'Tabela wyników',
  summary: 'Komponent pokazuje podium — trzech graczy z najwyższym wynikiem; przy imieniu lidera wyświetla się dopisek „(leader)”.',
  code,
  bugs: [
    {
      lines: [10],
      category: 'semantyka',
      hint: 'Co sort() robi z tablicą players?',
      description: 'Mutowanie propsów: sort() sortuje w miejscu tablicę z propsów — mutuje dane rodzica, który może używać ich w innej kolejności. Posortuj kopię: [...players].sort(byScore) albo players.toSorted(byScore).',
    },
    {
      lines: [7],
      category: 'logika',
      hint: 'Kto trafi na podium?',
      description: 'Logika: komparator sortuje rosnąco, więc na podium trafiają trzej najsłabsi gracze. Dla rankingu potrzebne b.score - a.score.',
    },
    {
      lines: [11],
      category: 'semantyka',
      hint: 'Jak będzie wyglądać imię lidera po trzecim renderze?',
      description: 'Mutacja obiektu z propsów w renderze: += zmienia obiekt gracza należący do rodzica, a render wykonuje się wielokrotnie, więc dopisek się kumuluje („Ann (leader) (leader)…”) i trafia też do innych widoków korzystających z tych danych. Render ma być czysty — dopisek dodaj tylko w JSX: podium.map((p, i) => ... {p.name}{i === 0 && \' (leader)\'} ...).',
    },
  ],
} satisfies Task;
