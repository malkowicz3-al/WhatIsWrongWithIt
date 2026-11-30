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
      lines: [17, 22, 23, 24, 25, 27, 28],
      category: 'SOLID',
      hint: 'Ile różnych rzeczy robi Send?',
      description: 'SRP: jedna metoda pobiera dane, formatuje CSV i wysyła maila — zmiana formatu raportu wymaga ruszania wysyłki. Wydziel formatowanie do osobnej funkcji/typu (np. func salesCSV(sales []Sale) ([]byte, error)), a Send niech tylko składa kroki.',
    },
    {
      lines: [10],
      category: 'semantyka',
      hint: 'Co zawiera buf przy drugim raporcie i przy dwóch równoległych?',
      description: 'Zmienna pakietowa ze stanem pojedynczego wywołania: buf jest współdzielony — każdy kolejny raport zawiera wszystkie poprzednie, a równoległe wywołania ścigają się o bufor (data race). Zadeklaruj var buf bytes.Buffer lokalnie w Send.',
    },
  ],
} satisfies Task;
