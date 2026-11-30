import code from './re-08.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-08',
  language: 'react',
  title: 'Panel sprzedaży',
  summary: 'Panel pobiera zamówienia i pokazuje ich liczbę oraz przychód; po rozwinięciu szczegółów pokazuje też odsetek zwrotów.',
  code,
  bugs: [
    {
      lines: [13, 14, 15, 16, 17, 18, 24, 25],
      category: 'SOLID',
      hint: 'Ile odpowiedzialności ma ten komponent?',
      description: 'SRP: komponent jednocześnie pobiera dane, liczy statystyki i je wyświetla. Wydziel hook useOrders() i czystą funkcję salesStats(orders) (łatwą do przetestowania), a komponent niech tylko renderuje wynik.',
    },
    {
      lines: [26],
      category: 'logika',
      hint: 'Czy refundRate liczy zwroty?',
      description: 'Logika: zły wzór — paid.length / orders.length to odsetek opłaconych, a nie zwróconych zamówień. Powinno być (orders.length - paid.length) / orders.length albo filtr po status === \'refunded\'.',
    },
    {
      lines: [23],
      category: 'semantyka',
      hint: 'Ile hooków wywoła ten komponent podczas ładowania, a ile po nim?',
      description: 'Hook po warunkowym return: useState stoi za wczesnymi return, więc w renderze „Loading” nie jest wywoływany, a po załadowaniu już tak — zmienia się liczba hooków i React rzuca błąd „Rendered more hooks than during the previous render”. Hooki wywołuj zawsze, w tej samej kolejności: przenieś useState na początek komponentu, przed if (error) / if (!orders).',
    },
  ],
} satisfies Task;
