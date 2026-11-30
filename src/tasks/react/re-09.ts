import code from './re-09.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-09',
  language: 'react',
  title: 'Układ strony z awatarem',
  summary: 'Aplikacja renderuje układ strony z paskiem bocznym, w którym widać awatar zalogowanego użytkownika.',
  code,
  bugs: [
    {
      lines: [7, 10, 13, 19, 23],
      category: 'Clean Code',
      hint: 'Które komponenty naprawdę potrzebują user?',
      description: 'Clean Code: prop drilling — Layout i Sidebar przyjmują user tylko po to, żeby przekazać go niżej. Użyj kontekstu (UserContext + useUser() w UserBadge) albo kompozycji: <Layout sidebar={<Sidebar badge={<UserBadge user={user} />} />} />.',
    },
  ],
} satisfies Task;
