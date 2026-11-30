import code from './go-25.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-25',
  language: 'go',
  title: 'Koszt wynagrodzeń',
  summary: 'MonthlyCost sumuje miesięczny koszt pracowników etatowych, stażystów, godzinowych i kontraktorów.',
  code,
  bugs: [
    {
      lines: [14, 17, 19, 21, 23],
      category: 'SOLID',
      hint: 'Co trzeba zmienić po dodaniu stażysty?',
      description: 'OCP: type switch na []any — każdy nowy typ pracownika wymaga zmiany MonthlyCost, a nieznany typ jest po cichu pomijany. Zdefiniuj interfejs Employee { MonthlyCostCents() int64 } i przyjmuj []Employee.',
    },
    {
      lines: [18],
      category: 'semantyka',
      hint: 'Ile kosztuje stażysta?',
      description: 'Brak przejścia do następnego case: Go nie przechodzi niejawnie do następnego case (a w type switch fallthrough jest niedozwolony), więc pusty case Intern nic nie robi i stażyści kosztują 0. Dodaj w nim total += v.MonthlyCents.',
    },
  ],
} satisfies Task;
