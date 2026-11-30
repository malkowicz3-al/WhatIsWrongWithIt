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
      lines: [16, 17, 18, 23],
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
    {
      lines: [14],
      category: 'semantyka',
      hint: 'Ile elementów ma short, zanim cokolwiek do niego dopiszesz?',
      description: 'make z długością zamiast pojemności: make([]Line, len(order)) tworzy slice z len(order) pustymi pozycjami, a append dopisuje dopiero za nimi — wynik zaczyna się od zerowych Line{} (pusty SKU, Qty 0), więc lista braków zawsze zawiera tyle fałszywych pozycji, ile linii ma zamówienie. Użyj make([]Line, 0, len(order)) albo var short []Line.',
    },
  ],
} satisfies Task;
