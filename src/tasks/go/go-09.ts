import code from './go-09.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-09',
  language: 'go',
  title: 'Ładowanie konfiguracji serwisu',
  summary: 'Load czyta konfigurację z pliku JSON, nadpisuje ją zmiennymi środowiskowymi i ustawia wartości domyślne.',
  code,
  bugs: [
    {
      lines: [31],
      category: 'logika',
      hint: 'Jak wygląda błąd zwracany przez readFile, gdy pliku nie ma?',
      description: 'readFile opakowuje błąd przez %w, więc porównanie == fs.ErrNotExist nigdy nie jest prawdziwe i domyślna konfiguracja się nie włącza. Użyj errors.Is(err, fs.ErrNotExist).',
    },
    {
      lines: [35, 39, 41],
      category: 'nie działa',
      hint: 'Co jest w cfg, gdy readFile zwróci błąd?',
      description: 'Po zalogowaniu błędu funkcja idzie dalej z cfg == nil i robi panic przy cfg.Port / cfg.DBURL. Zwróć błąd (albo domyślną konfigurację) zamiast kontynuować.',
    },
  ],
} satisfies Task;
