import code from './go-07.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-07',
  language: 'go',
  title: 'Miesięczny raport sprzedaży',
  summary: 'MonthlySales pobiera sprzedaż z miesiąca, buduje plik CSV i wysyła go mailem.',
  code,
  bugs: [
    {
      lines: [15, 20, 21, 22, 23, 24, 26, 27],
      category: 'SOLID',
      hint: 'Ile różnych rzeczy robi Send?',
      description: 'SRP: jedna metoda pobiera dane, formatuje CSV i wysyła maila — zmiana formatu raportu wymaga ruszania wysyłki. Wydziel formatowanie do osobnej funkcji/typu (np. func salesCSV(sales []Sale) ([]byte, error)), a Send niech tylko składa kroki.',
    },
  ],
} satisfies Task;
