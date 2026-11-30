import code from './re-05.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-05',
  language: 'react',
  title: 'Przelicznik temperatury',
  summary: 'Użytkownik wpisuje temperaturę w stopniach Celsjusza, a komponent pokazuje ją w Fahrenheitach.',
  code,
  bugs: [
    {
      lines: [5, 7, 8, 9],
      category: 'KISS',
      hint: 'Czy fahrenheit musi być osobnym stanem?',
      description: 'KISS: fahrenheit to stan pochodny synchronizowany efektem — dodatkowy render, chwilowo nieaktualna wartość i powielona wartość startowa 68. Wylicz w renderze: const fahrenheit = celsius * 9 / 5 + 32.',
    },
  ],
} satisfies Task;
