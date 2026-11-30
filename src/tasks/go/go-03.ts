import code from './go-03.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-03',
  language: 'go',
  title: 'Narzędzie importu',
  summary: 'Program CLI wczytuje konfigurację, czyta rekordy z pliku i wysyła je do API.',
  code,
  bugs: [
    {
      lines: [13, 14, 15, 19, 20, 21, 24, 25, 26],
      category: 'DRY',
      hint: 'Ile razy powtarza się ta sama obsługa błędu?',
      description: 'DRY: identyczny blok "wypisz błąd i os.Exit(1)" powtórzony trzy razy. Przenieś logikę do func run() error, która po prostu zwraca błędy, a w main zostaw jedno: if err := run(); err != nil { fmt.Fprintf(...); os.Exit(1) }.',
    },
    {
      lines: [12, 17],
      category: 'semantyka',
      hint: 'Kiedy flaga -config ma już wartość z linii poleceń?',
      description: 'Odczyt flagi przed flag.Parse(): *configPath w momencie LoadConfig to zawsze wartość domyślna "import.yaml", więc -config jest ignorowane. Wywołaj flag.Parse() zaraz po zdefiniowaniu flag, przed ich odczytem.',
    },
  ],
} satisfies Task;
