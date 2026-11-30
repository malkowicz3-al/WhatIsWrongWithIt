import code from './kt-01.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-01',
  language: 'kotlin',
  title: 'Cena zamówienia',
  summary: 'Serwis wczytuje zamówienie po ID i liczy jego kwotę z rabatem zależnym od typu klienta, zaokrągloną do groszy.',
  code,
  bugs: [
    {
      lines: [5, 17, 18, 19],
      category: 'SOLID',
      hint: 'Co trzeba zmienić, gdy dojdzie nowy typ klienta?',
      description: 'OCP: każdy nowy typ klienta to kolejna gałąź when i edycja serwisu, a typ jest zwykłym stringiem. Użyj enum CustomerType z polem discount (albo strategii rabatu) — serwis bierze order.customerType.discount.',
    },
    {
      lines: [15],
      category: 'wydajność',
      hint: 'Ile zamówień trzeba wczytać, żeby znaleźć jedno?',
      description: 'Wydajność: findAll().first ładuje wszystkie zamówienia do pamięci. Repozytorium ma findById — użyj repo.findById(orderId) (z obsługą braku zamówienia).',
    },
    {
      lines: [23],
      category: 'semantyka',
      hint: 'Co zwraca setScale?',
      description: 'Zignorowany wynik: BigDecimal jest niemutowalny — setScale zwraca nową wartość, która tu jest wyrzucana, więc metoda zwraca kwotę bez zaokrąglenia. Zwróć wynik: return total.setScale(2, RoundingMode.HALF_UP).',
    },
  ],
} satisfies Task;
