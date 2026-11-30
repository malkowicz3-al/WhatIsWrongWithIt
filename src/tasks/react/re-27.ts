import code from './re-27.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-27',
  language: 'react',
  title: 'Ikona koszyka',
  summary: 'Ikona w nagłówku prowadzi do koszyka (albo do logowania) i pokazuje liczbę produktów w koszyku. Przyciski „Dodaj do koszyka” w całej aplikacji wywołują addToCart.',
  code,
  bugs: [
    {
      lines: [16],
      category: 'semantyka',
      hint: 'Co pojawi się obok napisu przy pustym koszyku?',
      description: 'Liczba w warunku &&: dla itemCount = 0 wyrażenie 0 && ... zwraca 0, które React wyrenderuje jako tekst „0”. Użyj cart.itemCount > 0 && ....',
    },
    {
      lines: [8, 11, 13],
      category: 'Clean Code',
      hint: 'Jak czyta się !isNotLoggedIn?',
      description: 'Clean Code: zanegowana nazwa flagi wymusza podwójne przeczenie (!isNotLoggedIn). Nazwij prop pozytywnie — isLoggedIn — i pisz isLoggedIn ? \'/cart\' : \'/login\'.',
    },
    {
      lines: [1, 4],
      category: 'semantyka',
      hint: 'Co sprawi, że ikona przerenderuje się po addToCart?',
      description: 'Mutowalny obiekt modułu jako „store”: addToCart zmienia zwykły obiekt, o którym React nic nie wie, więc CartIcon nie przerenderuje się i licznik stoi w miejscu (zmieni się dopiero przy przypadkowym renderze); do tego każdy moduł może dowolnie nadpisać cart. Trzymaj liczbę w stanie Reacta — kontekst z useState/useReducer (CartProvider + useCart()) albo store z subskrypcją (useSyncExternalStore).',
    },
  ],
} satisfies Task;
