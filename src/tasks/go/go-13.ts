import code from './go-13.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-13',
  language: 'go',
  title: 'Braki magazynowe',
  summary: 'Shortages zwraca pozycje zamówienia, których nie da się zrealizować z obecnego stanu magazynu.',
  code,
  bugs: [
    {
      lines: [16, 17],
      category: 'wydajność',
      hint: 'Ile porównań przy 1000 produktów i 100 pozycjach?',
      description: 'Liniowe szukanie produktu w slice dla każdej pozycji (O(n·m)). Zbuduj raz map[string]int SKU → stan i sprawdzaj stock[l.SKU] — przy okazji brakujący SKU da 0, czyli też brak.',
    },
    {
      lines: [20],
      category: 'logika',
      hint: 'Kiedy brakuje towaru?',
      description: 'Odwrócone porównanie: pozycja trafia do braków, gdy towaru jest więcej niż potrzeba. Powinno być p.Stock < l.Qty.',
    },
  ],
} satisfies Task;
