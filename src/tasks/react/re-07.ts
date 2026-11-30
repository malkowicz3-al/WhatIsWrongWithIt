import code from './re-07.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-07',
  language: 'react',
  title: 'Lista ze stronicowaniem',
  summary: 'Komponent dzieli listę elementów na strony po 10 i pozwala przechodzić między nimi.',
  code,
  bugs: [
    {
      lines: [12],
      category: 'logika',
      hint: 'Ile stron wyjdzie dla 25 elementów?',
      description: 'Logika: Math.floor gubi ostatnią niepełną stronę (25 elementów to 2 strony, 5 ostatnich jest nieosiągalnych; 5 elementów daje „1 / 0”). Użyj Math.max(1, Math.ceil(items.length / PAGE_SIZE)).',
    },
    {
      lines: [14],
      category: 'logika',
      hint: 'Ile elementów faktycznie widać na stronie?',
      description: 'Logika: off-by-one — koniec w slice jest wyłączny, więc - 1 ucina jeden element z każdej strony (widać 9 zamiast 10). Powinno być items.slice(start, start + PAGE_SIZE).',
    },
  ],
} satisfies Task;
