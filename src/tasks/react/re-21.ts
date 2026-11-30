import code from './re-21.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-21',
  language: 'react',
  title: 'Podsumowanie skrzynki',
  summary: 'Nagłówek skrzynki odbiorczej pokazuje liczbę nieprzeczytanych wiadomości albo informację, że wszystko przeczytane.',
  code,
  bugs: [
    {
      lines: [3, 4, 5, 11, 13, 14, 16],
      category: 'KISS',
      hint: 'Czego nie potrafi zwykłe wyrażenie w JSX?',
      description: 'KISS: własny komponent If odtwarza to, co JSX już ma, a dwa przeciwne warunki trzeba utrzymywać ręcznie. Wystarczy {unread > 0 ? <p>...</p> : <p>All caught up</p>}.',
    },
    {
      lines: [12],
      category: 'logika',
      hint: 'Co zobaczy użytkownik z jedną albo pięcioma wiadomościami?',
      description: 'Logika: odwrócona odmiana — wychodzi „1 unread messages” i „5 unread message”. Powinno być unread === 1 ? \'\' : \'s\'.',
    },
  ],
} satisfies Task;
