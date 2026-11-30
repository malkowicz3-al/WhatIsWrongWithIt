import code from './re-19.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-19',
  language: 'react',
  title: 'Wyszukiwarka użytkowników',
  summary: 'Pole wyszukiwania filtruje listę użytkowników po imieniu, bez względu na wielkość liter.',
  code,
  bugs: [
    {
      lines: [10, 12, 14],
      category: 'KISS',
      hint: 'Czy results musi być stanem?',
      description: 'KISS: results to stan pochodny od users i query synchronizowany efektem — dodatkowy render i chwilowo nieaktualna lista. Wylicz w renderze: const results = users.filter(...).',
    },
    {
      lines: [13],
      category: 'logika',
      hint: 'Czy „an” znajdzie „Anna”?',
      description: 'Logika: małymi literami zamieniane jest tylko zapytanie, a imię nie — „An” niczego nie znajdzie, a „an” nie dopasuje „Anna”. Porównuj u.name.toLowerCase().includes(query.toLowerCase()).',
    },
    {
      lines: [16, 22],
      category: 'semantyka',
      hint: 'Czy po wpisaniu pierwszej litery da się pisać dalej?',
      description: 'Komponent zdefiniowany w komponencie: SearchInput to przy każdym renderze nowa funkcja, czyli dla Reacta nowy typ komponentu — po każdym znaku stary input jest odmontowywany i tworzony od nowa, więc traci fokus. Wstaw <input> bezpośrednio w JSX albo zdefiniuj SearchInput poza UserSearch i przekaż value/onChange w propsach.',
    },
  ],
} satisfies Task;
