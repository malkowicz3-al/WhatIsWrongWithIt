import code from './re-13.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-13',
  language: 'react',
  title: 'Ustawienia konta',
  summary: 'Panel ustawień pozwala włączyć newsletter, tryb ciemny i wybrać język, a potem zapisać zmiany albo zrezygnować z nich i zamknąć panel.',
  code,
  bugs: [
    {
      lines: [16, 18, 19, 23, 25, 28, 30],
      category: 'Clean Code',
      hint: 'Co oznaczają d, h, k i v?',
      description: 'Clean Code: nic nie mówiące nazwy — d, setD, h, k, v. Nazwij je settings, setSettings, updateSetting(key, value), żeby kod czytał się bez zgadywania.',
    },
    {
      lines: [35],
      category: 'semantyka',
      hint: 'Jakiego typu jest przycisk w formularzu, gdy nie podasz type?',
      description: 'Domyślny type="submit": przycisk w <form> bez atrybutu type jest przyciskiem wysyłającym, więc kliknięcie „Cancel” najpierw woła onCancel, a potem wysyła formularz — zmiany, z których użytkownik zrezygnował, zostają zapisane. Dodaj type="button" do przycisku Cancel.',
    },
  ],
} satisfies Task;
