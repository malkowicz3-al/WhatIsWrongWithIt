import code from './kt-01.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-01',
  language: 'kotlin',
  title: 'Cena zamówienia',
  summary: 'Serwis wczytuje zamówienie po ID i liczy jego kwotę z rabatem zależnym od typu klienta.',
  code,
  bugs: [
    {
      lines: [4, 16, 17, 18],
      category: 'SOLID',
      hint: 'Co trzeba zmienić, gdy dojdzie nowy typ klienta?',
      description: 'OCP: każdy nowy typ klienta to kolejna gałąź when i edycja serwisu, a typ jest zwykłym stringiem. Użyj enum CustomerType z polem discount (albo strategii rabatu) — serwis bierze order.customerType.discount.',
    },
    {
      lines: [14],
      category: 'wydajność',
      hint: 'Ile zamówień trzeba wczytać, żeby znaleźć jedno?',
      description: 'Wydajność: findAll().first ładuje wszystkie zamówienia do pamięci. Repozytorium ma findById — użyj repo.findById(orderId) (z obsługą braku zamówienia).',
    },
  ],
} satisfies Task;
