import code from './kt-30.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-30',
  language: 'kotlin',
  title: 'Najtańszy produkt z tagiem',
  summary: 'Katalog zwraca najtańszy produkt oznaczony danym tagiem i posortowaną listę nazw produktów oraz usuwa produkty z danym tagiem.',
  code,
  bugs: [
    {
      lines: [6, 7, 8, 9, 10, 14],
      category: 'KISS',
      hint: 'Czy biblioteka standardowa nie ma na to gotowej funkcji?',
      description: 'KISS: ręczna pętla z mutowalną zmienną i zagnieżdżonymi if-ami robi to, co jedna linia: products.filter { tag in it.tags }.minByOrNull { it.priceCents }.',
    },
    {
      lines: [20, 21],
      category: 'semantyka',
      hint: 'Co się dzieje, gdy usuwasz z listy, po której iterujesz?',
      description: 'Modyfikacja kolekcji podczas iteracji: remove w pętli for po tej samej liście rzuca ConcurrentModificationException. Użyj products.removeAll { tag in it.tags } (albo iteratora z iterator.remove()).',
    },
  ],
} satisfies Task;
