import code from './re-15.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-15',
  language: 'react',
  title: 'Kontekst ustawień',
  summary: 'Provider ustawień aplikacji (motyw, rozmiar czcionki, język) zapisywanych w localStorage, z hookiem i suwakiem rozmiaru czcionki.',
  code,
  bugs: [
    {
      lines: [28],
      category: 'logika',
      hint: 'Zmień rozmiar czcionki — co dzieje się z motywem i językiem?',
      description: 'setSettings(patch) zastępuje cały obiekt częściowym, gubiąc pozostałe pola (także w localStorage). Scal: setSettings(prev => ({ ...prev, ...patch })).',
    },
    {
      lines: [31],
      category: 'wydajność',
      hint: 'Czy value kontekstu jest tym samym obiektem między renderami?',
      description: 'Nowy obiekt value i nowa funkcja update w każdym renderze providera — wszyscy konsumenci renderują się ponownie. useCallback dla update i useMemo dla value.',
    },
    {
      lines: [19, 20],
      category: 'wydajność',
      hint: 'Kiedy wykonuje się JSON.parse(localStorage...)?',
      description: 'Wartość początkowa liczona przy każdym renderze (odczyt localStorage + parse), choć używana tylko raz. Użyj leniwej inicjalizacji: useState(() => ...).',
    },
  ],
} satisfies Task;
