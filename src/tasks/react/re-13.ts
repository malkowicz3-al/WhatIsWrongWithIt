import code from './re-13.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-13',
  language: 'react',
  title: 'Ustawienia konta',
  summary: 'Panel ustawień pozwala włączyć newsletter, tryb ciemny i wybrać język, a potem zapisać zmiany.',
  code,
  bugs: [
    {
      lines: [10, 12, 13, 17, 19, 22, 24],
      category: 'Clean Code',
      hint: 'Co oznaczają d, h, k i v?',
      description: 'Clean Code: nic nie mówiące nazwy — d, setD, h, k, v. Nazwij je settings, setSettings, updateSetting(key, value), żeby kod czytał się bez zgadywania.',
    },
  ],
} satisfies Task;
