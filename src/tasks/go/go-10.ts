import code from './go-10.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-10',
  language: 'go',
  title: 'Wczytywanie konfiguracji',
  summary: 'Load czyta konfigurację aplikacji ze zmiennych środowiskowych.',
  code,
  bugs: [
    {
      lines: [17, 19, 21, 24, 27, 30],
      category: 'KISS',
      hint: 'Czy te trzy poziomy zagnieżdżenia są potrzebne?',
      description: 'KISS: piramida zagnieżdżonych if/else, a obsługa błędu jest daleko od warunku. Użyj wczesnych powrotów: if cfg.DatabaseURL == "" { return ..., errors.New(...) }, potem PORT, potem Atoi — bez else.',
    },
  ],
} satisfies Task;
