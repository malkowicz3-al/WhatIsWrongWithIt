import code from './go-29.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-29',
  language: 'go',
  title: 'Przelew między kontami',
  summary: 'Serwis przelewa kwotę z jednego konta na drugie, jeśli na koncie źródłowym są środki.',
  code,
  bugs: [
    {
      lines: [27],
      category: 'logika',
      hint: 'Saldo którego konta trzeba sprawdzić?',
      description: 'Zła zmienna: sprawdzane są środki na koncie docelowym zamiast źródłowego, więc można przelać więcej, niż jest na koncie. Powinno być if from.BalanceCents < amountCents.',
    },
  ],
} satisfies Task;
