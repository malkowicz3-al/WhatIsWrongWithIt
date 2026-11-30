import code from './gn-02.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-02',
  language: 'general',
  title: 'Koszyk w sklepie',
  summary: 'Koszyk (odtworzony z zapisanych pozycji zamówienia) przechowuje pozycje (produkt i ilość) i liczy łączną kwotę w groszach na podstawie katalogu produktów, z rabatem za duże zamówienie.',
  code,
  bugs: [
    {
      lines: [4],
      category: 'semantyka',
      hint: 'Czyja jest lista _lines po init?',
      description: 'Aliasowanie: koszyk trzyma referencję do listy saved_lines wywołującego — add() modyfikuje z zewnątrz zapisane zamówienie, a zmiany listy z zewnątrz trafiają do koszyka z pominięciem walidacji quantity. Skopiuj listę w init: self._lines = copy(saved_lines).',
    },
    {
      lines: [14, 15, 16, 17],
      category: 'wydajność',
      hint: 'Ile razy przeglądany jest katalog?',
      description: 'Wyszukiwanie liniowe w pętli: dla każdej pozycji koszyka przeszukiwany jest cały katalog — O(pozycje × katalog). Zbuduj raz mapę id → produkt i pobieraj produkt w O(1).',
    },
    {
      lines: [21, 22],
      category: 'Clean Code',
      hint: 'Co oznaczają 20000 i 1500?',
      description: 'Magiczne liczby: próg rabatu i jego wysokość są wpisane na sztywno bez nazwy. Wydziel stałe, np. DISCOUNT_THRESHOLD i LARGE_ORDER_DISCOUNT.',
    },
  ],
} satisfies Task;
