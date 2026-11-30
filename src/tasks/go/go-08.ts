import code from './go-08.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-08',
  language: 'go',
  title: 'Produkty z kategorii',
  summary: 'Repozytorium zwraca produkty należące do wskazanej kategorii.',
  code,
  bugs: [
    {
      lines: [17, 28],
      category: 'wydajność',
      hint: 'Ile wierszy wraca z bazy, gdy kategoria ma 3 produkty?',
      description: 'Zapytanie pobiera całą tabelę products, a filtr jest dopiero w Go. Przenieś warunek do SQL: "SELECT id, name, category FROM products WHERE category = $1" z parametrem category.',
    },
    {
      lines: [18],
      category: 'semantyka',
      hint: 'Co się stanie, gdy zapytanie zwróci błąd?',
      description: 'defer przed sprawdzeniem błędu: przy błędzie QueryContext rows jest nil i odroczone rows.Close() powoduje panic. Przenieś defer rows.Close() za if err != nil { return nil, err }.',
    },
  ],
} satisfies Task;
