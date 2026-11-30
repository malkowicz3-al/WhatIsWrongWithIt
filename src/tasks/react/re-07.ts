import code from './re-07.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-07',
  language: 'react',
  title: 'Lista ze stronicowaniem',
  summary: 'Komponent dzieli listę elementów na strony po 10, pozwala przechodzić między nimi i informuje rodzica o numerze otwartej strony (np. żeby zapisać go w adresie URL).',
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
    {
      lines: [18],
      category: 'semantyka',
      hint: 'Jaką wartość ma page zaraz po setPage(next)?',
      description: 'Odczyt stanu tuż po setState: setPage nie zmienia zmiennej page w bieżącym renderze (to migawka), więc onPageChange dostaje poprzedni numer strony — URL jest zawsze o krok w tyle. Przekaż wartość, którą już znasz: onPageChange(next).',
    },
  ],
} satisfies Task;
