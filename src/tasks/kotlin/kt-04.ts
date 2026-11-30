import code from './kt-04.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-04',
  language: 'kotlin',
  title: 'Wyszukiwarka produktów',
  summary: 'Repozytorium JdbcTemplate i serwis zwracają produkty pasujące do frazy oraz najnowsze produkty.',
  code,
  bugs: [
    {
      lines: [16],
      category: 'bezpieczeństwo',
      hint: 'Skąd pochodzi phrase i jak trafia do SQL?',
      description: 'SQL injection: fraza od użytkownika wklejona w zapytanie. Użyj parametru: "... WHERE name LIKE ?" i przekaż "%$phrase%" jako argument.',
    },
    {
      lines: [26],
      category: 'wydajność',
      hint: 'Ile wierszy trzeba wczytać, żeby pokazać 10 najnowszych?',
      description: 'Cała tabela ładowana do pamięci i sortowana w aplikacji. Zrób osobne zapytanie z ORDER BY created_at DESC LIMIT ?.',
    },
    {
      lines: [27],
      category: 'logika',
      hint: 'W jakiej kolejności sortuje sortedBy?',
      description: 'sortedBy sortuje rosnąco, więc take(limit) zwraca najstarsze produkty. Potrzebne sortedByDescending (albo ORDER BY ... DESC w SQL).',
    },
  ],
} satisfies Task;
