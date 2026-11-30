import code from './kt-04.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-04',
  language: 'kotlin',
  title: 'Sprawdzenie stanów magazynowych',
  summary: 'Przed realizacją zamówienia klasa zwraca nazwy produktów, których stan w magazynie nie wystarcza na zamówioną ilość.',
  code,
  bugs: [
    {
      lines: [13, 14],
      category: 'wydajność',
      hint: 'Ile zapytań do repozytorium wykona zamówienie ze 100 pozycjami?',
      description: 'Wydajność: zapytanie w pętli (N+1) — osobne findById dla każdej pozycji. Pobierz wszystko jednym findAllById(lines.map { it.productId }) i zbuduj mapę associateBy { it.id }.',
    },
    {
      lines: [15],
      category: 'logika',
      hint: 'Co się stanie, gdy na stanie jest dokładnie tyle sztuk, ile zamówiono?',
      description: 'Logika (off-by-one): warunek <= uznaje za brakujący produkt, którego jest dokładnie tyle, ile trzeba. Powinno być product.stock < line.qty.',
    },
  ],
} satisfies Task;
