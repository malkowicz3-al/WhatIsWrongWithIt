import code from './gn-25.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-25',
  language: 'general',
  title: 'Okazje w sklepie',
  summary: 'Repozytorium wyszukuje produkty w bazie, a funkcja wybiera z kategorii aktywne produkty tańsze od średniej ceny w tej kategorii, do banera „okazje”.',
  code,
  bugs: [
    {
      lines: [5, 6, 17],
      category: 'semantyka',
      hint: 'Co musi wiedzieć wywołujący, żeby użyć search?',
      description: 'Przeciekająca abstrakcja: repozytorium przyjmuje fragment SQL, więc kod biznesowy zna nazwy kolumn i składnię bazy (a sklejanie z category otwiera SQL injection). Wystaw metodę domenową, np. find_active_by_category(category), z zapytaniem parametryzowanym.',
    },
    {
      lines: [20],
      category: 'wydajność',
      hint: 'Ile razy liczona jest średnia?',
      description: 'Ponowne liczenie w pętli: average_price przechodzi całą listę dla każdego produktu — O(n²). Policz średnią raz przed pętlą.',
    },
  ],
} satisfies Task;
