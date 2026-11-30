import code from './re-06.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-06',
  language: 'react',
  title: 'Lista artykułów ze stronicowaniem',
  summary: 'Komponent pobiera artykuły z wybranej kategorii stronami po 20 i pozwala przechodzić między stronami.',
  code,
  bugs: [
    {
      lines: [36],
      category: 'nie działa',
      hint: 'Co się dzieje po kliknięciu „Next”?',
      description: 'page brakuje w tablicy zależności, więc zmiana strony nie pobiera nowych danych, a po zmianie kategorii pobierana jest stara strona zamiast pierwszej. Zależności: [category, page].',
    },
    {
      lines: [14, 38],
      category: 'nie działa',
      hint: 'Co robi wywołanie setState bezpośrednio w ciele komponentu?',
      description: 'setPages w renderze wywołuje kolejny render w nieskończoność („Too many re-renders”). Liczba stron to wartość pochodna: const pages = Math.ceil(total / PAGE_SIZE).',
    },
    {
      lines: [53],
      category: 'logika',
      hint: 'Co jest za ostatnią stroną?',
      description: 'Przycisk „Next” nie jest blokowany na ostatniej stronie — można przejść na puste strony. Dodaj disabled={page >= pages}.',
    },
  ],
} satisfies Task;
