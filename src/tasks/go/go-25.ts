import code from './go-25.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-25',
  language: 'go',
  title: 'Koszt wynagrodzeń',
  summary: 'MonthlyCost sumuje miesięczny koszt pracowników etatowych, godzinowych i kontraktorów.',
  code,
  bugs: [
    {
      lines: [12, 15, 16, 18, 20],
      category: 'SOLID',
      hint: 'Co trzeba zmienić po dodaniu stażysty?',
      description: 'OCP: type switch na []any — każdy nowy typ pracownika wymaga zmiany MonthlyCost, a nieznany typ jest po cichu pomijany. Zdefiniuj interfejs Employee { MonthlyCostCents() int64 } i przyjmuj []Employee.',
    },
  ],
} satisfies Task;
