import code from './gn-09.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-09',
  language: 'general',
  title: 'Jednostki w grze',
  summary: 'Gra strategiczna: jednostki mają punkty życia, siłę ataku i pozycję; w turze każda żywa jednostka armii przesuwa się naprzód i atakuje wroga. Wieże to jednostki stacjonarne.',
  code,
  bugs: [
    {
      lines: [22, 23, 24, 29],
      category: 'semantyka',
      hint: 'Czy wieżę można użyć wszędzie tam, gdzie Unit?',
      description: 'Naruszenie LSP: Tower dziedziczy move, ale rzuca wyjątek — advance działający na Unit wywraca się, gdy w armii jest wieża. Wydziel ruch do osobnej abstrakcji (np. Movable / komponent ruchu), żeby Tower nie obiecywał czegoś, czego nie umie.',
    },
    {
      lines: [13],
      category: 'logika',
      hint: 'Czyje obrażenia odejmuje take_damage?',
      description: 'Zła zmienna: take_damage odejmuje siłę ataku ofiary (self._power) zamiast otrzymanego amount. Powinno być: self._hp = max(0, self._hp - amount).',
    },
  ],
} satisfies Task;
