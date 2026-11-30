import code from './gn-30.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-30',
  language: 'general',
  title: 'Drzewo kategorii sklepu',
  summary: 'Kategorie produktów tworzą drzewo: każda ma niepustą nazwę i opcjonalnego rodzica, można ją przemianować, pokazać jej ścieżkę od korzenia i poziom zagnieżdżenia.',
  code,
  bugs: [
    {
      lines: [14, 15],
      category: 'semantyka',
      hint: 'Czy po rename nazwa nadal spełnia reguły z konstruktora?',
      description: 'Setter omijający walidację: rename ustawia nazwę bez _validate_name, więc można przemianować kategorię na pusty napis lub null. Wywołaj self._validate_name(name) przed przypisaniem.',
    },
    {
      lines: [25],
      category: 'logika',
      hint: 'Kiedy ta rekurencja się kończy?',
      description: 'Brak warunku stopu: depth nie obsługuje korzenia — dla kategorii bez rodzica wywołuje depth() na null. Dodaj przypadek bazowy: if self._parent == null: return 1.',
    },
  ],
} satisfies Task;
