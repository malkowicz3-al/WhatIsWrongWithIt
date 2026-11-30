import code from './gn-10.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-10',
  language: 'general',
  title: 'Katalog biblioteki',
  summary: 'Biblioteka przechowuje książki, pozwala je wypożyczać po numerze ISBN i wyszukiwać po tytule (dokładnie lub po fragmencie).',
  code,
  bugs: [
    {
      lines: [1],
      category: 'semantyka',
      hint: 'Czy biblioteka JEST listą?',
      description: 'Dziedziczenie zamiast kompozycji: Library dziedziczy po List, więc z zewnątrz można wywołać remove, clear czy insert z pominięciem reguł biblioteki (i rozspójnić listę z indeksem _books_by_isbn). Biblioteka MA listę książek — trzymaj ją w prywatnym polu (self._books) i wystaw tylko potrzebne operacje.',
    },
    {
      lines: [19, 22],
      category: 'Clean Code',
      hint: 'Co mówi search("Dune", true) w miejscu wywołania?',
      description: 'Flaga w parametrze: exact przełącza dwa różne zachowania jednej metody, a wywołanie search(text, true) jest nieczytelne. Rozdziel na find_by_title(title) i search_by_fragment(text).',
    },
  ],
} satisfies Task;
