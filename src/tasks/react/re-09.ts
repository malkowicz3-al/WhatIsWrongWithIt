import code from './re-09.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-09',
  language: 'react',
  title: 'Panel sprzedaży',
  summary: 'Dashboard pobiera zamówienia z zakresu dat i pokazuje przychód, średnią wartość zamówienia, top 5 oraz zegar odświeżany co sekundę.',
  code,
  bugs: [
    {
      lines: [12, 28],
      category: 'wydajność',
      hint: 'Ile razy wykona się efekt pobierający zamówienia?',
      description: 'filters to nowy obiekt w każdym renderze, więc efekt odpala się po każdym renderze, setOrders wywołuje kolejny render — nieskończona pętla zapytań. Zależności: [from, to].',
    },
    {
      lines: [30, 31],
      category: 'wydajność',
      hint: 'Co jest przeliczane przy każdym tyknięciu zegara?',
      description: 'Sortowanie i sumowanie wszystkich zamówień działa w każdym renderze, a zegar renderuje komponent co sekundę. Opakuj w useMemo(..., [orders]) albo wydziel zegar do osobnego komponentu.',
    },
    {
      lines: [32],
      category: 'logika',
      hint: 'Co pokaże średnia, gdy w zakresie nie ma zamówień?',
      description: 'Dzielenie przez orders.length = 0 daje NaN. Obsłuż pustą listę: orders.length ? revenue / orders.length : 0.',
    },
  ],
} satisfies Task;
