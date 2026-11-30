import code from './re-21.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-21',
  language: 'react',
  title: 'Podsumowanie skrzynki',
  summary: 'Nagłówek skrzynki odbiorczej pokazuje temat najnowszej wiadomości oraz liczbę nieprzeczytanych wiadomości albo informację, że wszystko przeczytane.',
  code,
  bugs: [
    {
      lines: [8, 9, 10, 16, 18, 19, 21, 22, 24],
      category: 'KISS',
      hint: 'Czego nie potrafi zwykłe wyrażenie w JSX?',
      description: 'KISS: własny komponent If odtwarza to, co JSX już ma, a dwa przeciwne warunki trzeba utrzymywać ręcznie. Wystarczy {unread > 0 ? <p>...</p> : <p>All caught up</p>}.',
    },
    {
      lines: [20],
      category: 'logika',
      hint: 'Co zobaczy użytkownik z jedną albo pięcioma wiadomościami?',
      description: 'Logika: odwrócona odmiana — wychodzi „1 unread messages” i „5 unread message”. Powinno być unread === 1 ? \'\' : \'s\'.',
    },
    {
      lines: [17],
      category: 'semantyka',
      hint: 'Kiedy obliczane jest messages[0].subject — przed czy po sprawdzeniu warunku przez If?',
      description: 'Zachłanne wyliczanie children: JSX dziecka jest obliczany przez rodzica, zanim If w ogóle dostanie condition, więc przy pustej skrzynce messages[0].subject rzuca TypeError i wywraca cały nagłówek. If nie działa jak instrukcja warunkowa — użyj {messages.length > 0 && <p>Latest: {messages[0].subject}</p>} (albo messages[0]?.subject).',
    },
  ],
} satisfies Task;
