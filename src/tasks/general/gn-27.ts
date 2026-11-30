import code from './gn-27.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-27',
  language: 'general',
  title: 'Korekta zdjęcia',
  summary: 'Edytor zdjęć w odcieniach szarości przycina obraz i koryguje jasność, kontrast oraz opcjonalnie odwraca kolory.',
  code,
  bugs: [
    {
      lines: [7, 11],
      category: 'semantyka',
      hint: 'Czy przypisanie do pixel zmienia listę row?',
      description: 'Wartość zamiast referencji: pixel to lokalna kopia wartości, więc przypisanie pixel = ... nie zmienia wiersza — funkcja zwraca przycięty, ale niezmieniony obraz. Iteruj po indeksach i przypisuj row[i] = clamp(...) (albo buduj nowe wiersze).',
    },
    {
      lines: [4],
      category: 'Clean Code',
      hint: 'Ile argumentów ma adjust_image?',
      description: 'Długa lista parametrów: 8 argumentów, w tym flaga i cztery liczby prostokąta, łatwo pomylić kolejnością. Zgrupuj je w obiekty, np. CropArea(x, y, width, height) i Adjustments(brightness, contrast, invert), albo rozdziel na crop() i adjust().',
    },
  ],
} satisfies Task;
