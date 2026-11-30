import code from './kt-21.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-21',
  language: 'kotlin',
  title: 'Cena pobytu w hotelu',
  summary: 'Klasa liczy cenę pobytu: koszt pokoju za każdą noc oraz opcjonalnie opłatę miejscową za każdego gościa i noc.',
  code,
  bugs: [
    {
      lines: [14],
      category: 'logika',
      hint: 'Przez co mnożona jest cena za noc?',
      description: 'Logika: zła zmienna — cena pokoju za noc mnożona jest przez liczbę gości zamiast liczby nocy. Powinno być stay.room.pricePerNight * nights.',
    },
    {
      lines: [10, 15],
      category: 'Clean Code',
      hint: 'Co oznacza total(stay, false) w miejscu wywołania?',
      description: 'Flaga Boolean w parametrze: metoda robi dwie różne rzeczy zależnie od flagi, a wywołanie jest nieczytelne. Rozdziel na roomCost(stay) i cityTax(stay) (total = suma obu).',
    },
  ],
} satisfies Task;
