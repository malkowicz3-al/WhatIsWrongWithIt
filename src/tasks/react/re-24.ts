import code from './re-24.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-24',
  language: 'react',
  title: 'Lista zadań',
  summary: 'Lista zadań pozwala odhaczać zadania jako wykonane i pokazuje, ile jest już zrobionych.',
  code,
  bugs: [
    {
      lines: [11, 15, 20],
      category: 'KISS',
      hint: 'Czy doneCount musi być osobnym stanem?',
      description: 'KISS: doneCount to stan pochodny aktualizowany ręcznie obok todos — łatwo o rozjazd (tu rośnie przy każdym kliknięciu). Wylicz w renderze: const doneCount = todos.filter(t => t.done).length.',
    },
    {
      lines: [14],
      category: 'logika',
      hint: 'Da się odznaczyć wykonane zadanie?',
      description: 'Logika: toggle zawsze ustawia done: true, więc zadania nie da się odznaczyć. Powinno być { ...t, done: !t.done }.',
    },
  ],
} satisfies Task;
