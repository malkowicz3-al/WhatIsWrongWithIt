import code from './re-05.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-05',
  language: 'react',
  title: 'Przelicznik temperatury',
  summary: 'Użytkownik wpisuje temperaturę w stopniach Celsjusza, a komponent pokazuje ją w Fahrenheitach i kelwinach.',
  code,
  bugs: [
    {
      lines: [5, 7, 8, 9],
      category: 'KISS',
      hint: 'Czy fahrenheit musi być osobnym stanem?',
      description: 'KISS: fahrenheit to stan pochodny synchronizowany efektem — dodatkowy render, chwilowo nieaktualna wartość i powielona wartość startowa 68. Wylicz w renderze: const fahrenheit = Number(celsius) * 9 / 5 + 32.',
    },
    {
      lines: [4, 18],
      category: 'semantyka',
      hint: 'Ile kelwinów wyjdzie dla 20 °C?',
      description: 'Konkatenacja zamiast dodawania: celsius jest stringiem (wartość inputa), więc + skleja napisy — dla „20” wychodzi „20273.15” zamiast 293.15. Zamień na liczbę przed dodawaniem: Number(celsius) + 273.15 (najlepiej raz: const c = Number(celsius)).',
    },
  ],
} satisfies Task;
