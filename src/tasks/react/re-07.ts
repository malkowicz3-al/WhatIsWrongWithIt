import code from './re-07.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-07',
  language: 'react',
  title: 'Okno modalne',
  summary: 'Okno dialogowe zamykane klawiszem Escape, przyciskiem lub kliknięciem w tło; blokuje przewijanie strony pod spodem.',
  code,
  bugs: [
    {
      lines: [11, 13],
      category: 'nie działa',
      hint: 'Czy hooki są wywoływane przy każdym renderze w tej samej kolejności?',
      description: 'Wczesny return przed useEffect to warunkowe wywołanie hooka — przy zmianie open React rzuca błąd o liczbie hooków. Przenieś warunek do efektu i do JSX (return null po hookach).',
    },
    {
      lines: [17, 18, 19],
      category: 'nie działa',
      hint: 'Co zostaje po zamknięciu modala?',
      description: 'Efekt nie zwraca cleanupu: listener keydown zostaje na window (mnoży się przy każdej zmianie onClose), a body zostaje z overflow: hidden. Zwróć () => { removeEventListener; overflow = "" }.',
    },
    {
      lines: [22, 23],
      category: 'logika',
      hint: 'Kliknij w treść okna, np. w nagłówek.',
      description: 'Kliknięcie wewnątrz okna bąbelkuje do tła i zamyka modal. Sprawdzaj e.target === e.currentTarget w onClick tła albo dodaj stopPropagation na .modal.',
    },
  ],
} satisfies Task;
