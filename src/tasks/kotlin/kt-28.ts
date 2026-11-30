import code from './kt-28.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-28',
  language: 'kotlin',
  title: 'Szablony wiadomości',
  summary: 'Klasa buduje treść wiadomości do klienta o wysyłce zamówienia, zaksięgowaniu płatności i zamknięciu konta oraz skrócony podgląd wiadomości.',
  code,
  bugs: [
    {
      lines: [6, 8, 11, 13, 16, 18],
      category: 'DRY',
      hint: 'Co trzeba zrobić, żeby zmienić powitanie albo stopkę?',
      description: 'DRY: powitanie i stopka są skopiowane w każdej metodzie. Wydziel prywatną funkcję wrap(customer, body) = "Hello ${customer.name},\\n\\n$body\\n\\nBest regards,\\n$companyName" i przekazuj do niej tylko treść.',
    },
    {
      lines: [20],
      category: 'semantyka',
      hint: 'Co zwraca also?',
      description: 'also zamiast let: also zwraca obiekt, na którym je wywołano, a wynik take w lambdzie jest wyrzucany — preview zwraca całą wiadomość. Użyj message.take(PREVIEW_LENGTH) (albo let).',
    },
  ],
} satisfies Task;
