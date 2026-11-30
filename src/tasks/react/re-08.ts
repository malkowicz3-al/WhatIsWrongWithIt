import code from './re-08.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-08',
  language: 'react',
  title: 'Panel sprzedaży',
  summary: 'Panel pobiera zamówienia i pokazuje ich liczbę, przychód oraz odsetek zwrotów.',
  code,
  bugs: [
    {
      lines: [13, 14, 15, 16, 17, 18, 23, 24],
      category: 'SOLID',
      hint: 'Ile odpowiedzialności ma ten komponent?',
      description: 'SRP: komponent jednocześnie pobiera dane, liczy statystyki i je wyświetla. Wydziel hook useOrders() i czystą funkcję salesStats(orders) (łatwą do przetestowania), a komponent niech tylko renderuje wynik.',
    },
    {
      lines: [25],
      category: 'logika',
      hint: 'Czy refundRate liczy zwroty?',
      description: 'Logika: zły wzór — paid.length / orders.length to odsetek opłaconych, a nie zwróconych zamówień. Powinno być (orders.length - paid.length) / orders.length albo filtr po status === \'refunded\'.',
    },
  ],
} satisfies Task;
