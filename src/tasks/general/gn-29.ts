import code from './gn-29.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-29',
  language: 'general',
  title: 'Logowanie z blokadą konta',
  summary: 'Serwis logowania sprawdza hasło użytkownika i blokuje konto po 5 nieudanych próbach; udane logowanie zeruje licznik.',
  code,
  bugs: [
    {
      lines: [10, 11],
      category: 'semantyka',
      hint: 'Co zmienia samo sprawdzenie, czy konto jest zablokowane?',
      description: 'Zapytanie z efektem ubocznym (CQS): is_locked zwiększa licznik prób przy każdym wywołaniu — także przy poprawnym haśle i przy zwykłym sprawdzeniu statusu (np. z panelu admina). Rozdziel: is_locked tylko czyta, a record_failure(username) zwiększa licznik po nieudanej próbie.',
    },
    {
      lines: [16, 17, 18],
      category: 'Clean Code',
      hint: 'Ile poziomów wcięcia ma udane logowanie?',
      description: 'Głębokie zagnieżdżenie: trzy zagnieżdżone if ukrywają ścieżkę sukcesu. Użyj klauzul ochronnych (if user == null: raise ...; if self.is_locked(...): raise ...) i zostaw jedną płaską ścieżkę.',
    },
  ],
} satisfies Task;
