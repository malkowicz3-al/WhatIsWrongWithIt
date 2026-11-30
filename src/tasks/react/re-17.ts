import code from './re-17.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-17',
  language: 'react',
  title: 'Plakietka statusu',
  summary: 'Plakietka pokazuje status konta użytkownika w kolorze zależnym od statusu, z podpowiedzią wyjaśniającą status.',
  code,
  bugs: [
    {
      lines: [7, 8, 9, 10, 11, 12, 13, 14],
      category: 'KISS',
      hint: 'Jak dodać piąty status?',
      description: 'KISS: łańcuch zagnieżdżonych ternary do prostego mapowania wartość → kolor. Użyj obiektu const STATUS_COLOR: Record<Status, string> = { active: \'green\', ... } — TypeScript dopilnuje też, żeby żaden status nie został pominięty.',
    },
    {
      lines: [17],
      category: 'semantyka',
      hint: 'Jaką klasę CSS dostanie plakietka?',
      description: 'Interpolacja w zwykłym cudzysłowie: ${...} działa tylko w template literal, a atrybut JSX w cudzysłowie to dosłowny tekst — każda plakietka dostaje klasę „badge--${color}”, więc żaden status nie ma koloru (a color jest liczony na darmo). Użyj className={`badge badge--${color}`}.',
    },
  ],
} satisfies Task;
