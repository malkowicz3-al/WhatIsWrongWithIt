import code from './re-17.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-17',
  language: 'react',
  title: 'Plakietka statusu',
  summary: 'Plakietka pokazuje status konta użytkownika w kolorze zależnym od statusu.',
  code,
  bugs: [
    {
      lines: [4, 5, 6, 7, 8, 9, 10, 11],
      category: 'KISS',
      hint: 'Jak dodać piąty status?',
      description: 'KISS: łańcuch zagnieżdżonych ternary do prostego mapowania wartość → kolor. Użyj obiektu const STATUS_COLOR: Record<Status, string> = { active: \'green\', ... } — TypeScript dopilnuje też, żeby żaden status nie został pominięty.',
    },
  ],
} satisfies Task;
