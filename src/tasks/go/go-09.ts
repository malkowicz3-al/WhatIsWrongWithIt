import code from './go-09.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-09',
  language: 'go',
  title: 'Ostatnie zamówienia',
  summary: 'Serwis zwraca listę ostatnich zamówień z nazwą klienta do wyświetlenia w panelu.',
  code,
  bugs: [
    {
      lines: [23],
      category: 'wydajność',
      hint: 'Ile zapytań idzie do bazy przy 50 zamówieniach?',
      description: 'Zapytanie w pętli (N+1): osobny Get klienta dla każdego zamówienia. Zbierz CustomerID, pobierz klientów jednym zapytaniem (np. GetMany(ctx, ids)) i zbuduj map[string]Customer.',
    },
    {
      lines: [21, 27],
      category: 'logika',
      hint: 'Ile elementów ma views na końcu i jakie są pierwsze?',
      description: 'make z długością len(orders), a potem append — wynik zaczyna się od len(orders) pustych OrderView. Użyj make([]OrderView, 0, len(orders)) albo przypisuj po indeksie.',
    },
    {
      lines: [17],
      category: 'semantyka',
      hint: 'Co, gdy klient przerwie żądanie?',
      description: 'Zignorowany kontekst: Recent dostaje ctx, ale zapytanie idzie z context.Background(), więc anulowanie żądania i timeouty nie przerywają zapytania. Przekaż ctx dalej: s.orders.Recent(ctx, limit).',
    },
  ],
} satisfies Task;
