import code from './re-27.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-27',
  language: 'react',
  title: 'Ikona koszyka',
  summary: 'Ikona w nagłówku prowadzi do koszyka (albo do logowania) i pokazuje liczbę produktów w koszyku.',
  code,
  bugs: [
    {
      lines: [11],
      category: 'logika',
      hint: 'Co pojawi się obok napisu przy pustym koszyku?',
      description: 'Logika: dla itemCount = 0 wyrażenie 0 && ... zwraca 0, które React wyrenderuje jako tekst „0”. Użyj itemCount > 0 && ....',
    },
    {
      lines: [3, 6, 8],
      category: 'Clean Code',
      hint: 'Jak czyta się !isNotLoggedIn?',
      description: 'Clean Code: zanegowana nazwa flagi wymusza podwójne przeczenie (!isNotLoggedIn). Nazwij prop pozytywnie — isLoggedIn — i pisz isLoggedIn ? \'/cart\' : \'/login\'.',
    },
  ],
} satisfies Task;
