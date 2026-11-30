import code from './re-24.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-24',
  language: 'react',
  title: 'Lista zadań',
  summary: 'Lista zadań pozwala odhaczać zadania jako wykonane i pokazuje, ile jest już zrobionych. Stan listy jest zapisywany w localStorage (odczytuje go rodzic przy starcie).',
  code,
  bugs: [
    {
      lines: [11, 19, 24],
      category: 'KISS',
      hint: 'Czy doneCount musi być osobnym stanem?',
      description: 'KISS: doneCount to stan pochodny aktualizowany ręcznie obok todos — łatwo o rozjazd (tu rośnie przy każdym kliknięciu). Wylicz w renderze: const doneCount = todos.filter(t => t.done).length.',
    },
    {
      lines: [18],
      category: 'logika',
      hint: 'Da się odznaczyć wykonane zadanie?',
      description: 'Logika: toggle zawsze ustawia done: true, więc zadania nie da się odznaczyć. Powinno być { ...t, done: !t.done }.',
    },
    {
      lines: [13, 14, 15],
      category: 'semantyka',
      hint: 'Kiedy zapisują się zmiany w liście?',
      description: 'Brakująca zależność efektu: efekt korzysta z todos, ale ma pustą tablicę zależności, więc zapisuje tylko stan początkowy przy montowaniu — późniejsze odhaczenia nie trafiają do localStorage i znikają po odświeżeniu. Dodaj todos do zależności: }, [todos]).',
    },
  ],
} satisfies Task;
