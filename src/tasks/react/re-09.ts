import code from './re-09.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-09',
  language: 'react',
  title: 'Układ strony z awatarem',
  summary: 'Aplikacja renderuje układ strony z paskiem bocznym, w którym widać awatar zalogowanego użytkownika. Na wąskim oknie pasek przechodzi w wersję kompaktową.',
  code,
  bugs: [
    {
      lines: [11, 14, 17, 23, 33],
      category: 'Clean Code',
      hint: 'Które komponenty naprawdę potrzebują user?',
      description: 'Clean Code: prop drilling — Layout i Sidebar przyjmują user tylko po to, żeby przekazać go niżej. Użyj kontekstu (UserContext + useUser() w UserBadge) albo kompozycji: <Layout sidebar={<Sidebar badge={<UserBadge user={user} />} />} />.',
    },
    {
      lines: [25, 26, 27, 28],
      category: 'semantyka',
      hint: 'Co dzieje się z nasłuchiwaniem resize, gdy Sidebar zniknie?',
      description: 'Efekt bez sprzątania: listener resize jest dodawany przy montowaniu, ale nigdy usuwany — po odmontowaniu Sidebar dalej woła setCompact (wyciek pamięci), a każde ponowne zamontowanie (i podwójny efekt w StrictMode) dokłada kolejny listener. Zwróć cleanup: return () => window.removeEventListener(\'resize\', onResize).',
    },
  ],
} satisfies Task;
