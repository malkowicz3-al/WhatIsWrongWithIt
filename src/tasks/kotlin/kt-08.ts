import code from './kt-08.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-08',
  language: 'kotlin',
  title: 'Uprawnienia do dokumentów',
  summary: 'Polityka dostępu decyduje o odczycie i edycji dokumentów, a serwis logowania sprawdza hasło i klucz API.',
  code,
  bugs: [
    {
      lines: [11],
      category: 'bezpieczeństwo',
      hint: 'Kto może edytować dokument zgodnie z tym warunkiem?',
      description: 'Przez || każdy USER ze swojego działu może edytować, a MANAGER każdy dokument. Powinno być: ADMIN || (MANAGER && ten sam dział).',
    },
    {
      lines: [26],
      category: 'bezpieczeństwo',
      hint: 'Co ląduje w logach przy każdej próbie logowania?',
      description: 'Hasło jawnym tekstem w logach. Loguj tylko login (i ewentualnie wynik próby).',
    },
    {
      lines: [35],
      category: 'nie działa',
      hint: 'Jak w Kotlinie porównuje się zawartość stringów?',
      description: '=== porównuje referencje; string z nagłówka to inny obiekt, więc wynik zawsze false. Użyj == (najlepiej MessageDigest.isEqual dla stałego czasu) i obsłuż null.',
    },
  ],
} satisfies Task;
