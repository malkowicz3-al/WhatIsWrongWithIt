import code from './go-04.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-04',
  language: 'go',
  title: 'Repozytorium użytkowników',
  summary: 'Repozytorium SQL zwraca użytkowników o danej roli i liczbę wszystkich użytkowników.',
  code,
  bugs: [
    {
      lines: [20],
      category: 'bezpieczeństwo',
      hint: 'Co, jeśli role zawiera apostrof?',
      description: 'Zapytanie sklejane przez fmt.Sprintf pozwala na SQL injection. Użyj parametru: QueryContext(ctx, "... WHERE role = $1", role).',
    },
    {
      lines: [21],
      category: 'wydajność',
      hint: 'Co dzieje się z połączeniem po pętli po rows?',
      description: 'Brak defer rows.Close() — przy wcześniejszym return (błąd Scan) połączenie nie wraca do puli i pula się wyczerpuje. Dodaj defer rows.Close() zaraz po sprawdzeniu err.',
    },
    {
      lines: [34],
      category: 'logika',
      hint: 'Skąd wiadomo, że pętla rows.Next() skończyła się, bo nie ma więcej danych?',
      description: 'Brak sprawdzenia rows.Err() — błąd w trakcie iteracji (np. zerwane połączenie) daje niepełną listę zwracaną jako sukces. Przed return sprawdź if err := rows.Err(); err != nil.',
    },
    {
      lines: [39],
      category: 'nie działa',
      hint: 'Co przyjmuje Scan jako argument?',
      description: 'Scan(n) przekazuje wartość zamiast wskaźnika — Scan zawsze zwraca błąd, a n zostaje 0. Użyj Scan(&n).',
    },
  ],
} satisfies Task;
