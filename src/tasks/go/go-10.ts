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
      lines: [19, 21, 23, 26, 29, 32],
      category: 'KISS',
      hint: 'Czy te trzy poziomy zagnieżdżenia są potrzebne?',
      description: 'KISS: piramida zagnieżdżonych if/else, a obsługa błędu jest daleko od warunku. Użyj wczesnych powrotów: if cfg.DatabaseURL == "" { return ..., errors.New(...) }, potem PORT, potem Atoi — bez else.',
    },
    {
      lines: [18],
      category: 'semantyka',
      hint: 'Ile wynosi ShutdownTimeout?',
      description: 'Jednostka time.Duration: liczba 30 to 30 nanosekund, nie 30 sekund — zamknięcie aplikacji nie poczeka na żadne żądanie. Napisz ShutdownTimeout: 30 * time.Second.',
    },
  ],
} satisfies Task;
