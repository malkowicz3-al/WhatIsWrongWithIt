import code from './go-13.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-13',
  language: 'go',
  title: 'Okresowa synchronizacja danych',
  summary: 'Syncer co interwał pobiera zmiany ze źródła i przekazuje je kanałem do konsumenta.',
  code,
  bugs: [
    {
      lines: [31],
      category: 'współbieżność',
      hint: 'Co, jeśli nikt nie odbiera z updates, a ctx zostanie anulowany?',
      description: 'Wysyłka do kanału blokuje bez względu na ctx — Run nie kończy się po anulowaniu (wyciek goroutine). Wysyłaj w select z case <-ctx.Done(): return.',
    },
    {
      lines: [39],
      category: 'współbieżność',
      hint: 'Jak zatrzymać Consume?',
      description: 'Pętla w Consume nie ma warunku wyjścia ani ctx, więc goroutine konsumenta żyje wiecznie. Przyjmij ctx i dodaj case <-ctx.Done(): return.',
    },
  ],
} satisfies Task;
