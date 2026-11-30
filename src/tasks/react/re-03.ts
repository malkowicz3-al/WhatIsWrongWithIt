import code from './re-03.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-03',
  language: 'react',
  title: 'Lista zadań',
  summary: 'Prosta lista to-do: dodawanie, odhaczanie i usuwanie zadań oraz licznik pozostałych.',
  code,
  bugs: [
    {
      lines: [17, 18],
      category: 'nie działa',
      hint: 'Zadanie się pojawia — ale czy na pewno dzięki setTodos?',
      description: 'push mutuje tablicę ze stanu, a setTodos dostaje tę samą referencję, więc samo w sobie nie wywołuje re-renderu — zadanie pojawia się tylko przypadkiem, bo sąsiednie setRemaining/setTitle i tak renderują komponent. Gdy ktoś je usunie, lista przestanie się odświeżać; mutacja psuje też React.memo i porównania referencji (useMemo, zależności efektów) oraz zachowanie w StrictMode. Użyj setTodos(prev => [...prev, nowy]).',
    },
    {
      lines: [16],
      category: 'logika',
      hint: 'Dodaj trzy zadania, usuń pierwsze i dodaj kolejne — jakie dostanie id?',
      description: 'id = todos.length + 1 powtarza się po usunięciu elementu (duplikaty key, toggle/remove trafia w dwa zadania). Użyj crypto.randomUUID() albo licznika.',
    },
    {
      lines: [12, 19],
      category: 'logika',
      hint: 'Co dzieje się z licznikiem po odhaczeniu albo usunięciu zadania?',
      description: 'remaining to stan pochodny trzymany osobno i aktualizowany tylko przy dodawaniu. Wylicz go w renderze: todos.filter(t => !t.done).length.',
    },
  ],
} satisfies Task;
