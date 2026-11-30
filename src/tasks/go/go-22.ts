import code from './go-22.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-22',
  language: 'go',
  title: 'Archiwizacja i usuwanie projektów',
  summary: 'Dwa handlery HTTP archiwizują lub usuwają projekt o ID podanym w ścieżce.',
  code,
  bugs: [
    {
      lines: [12, 13, 14, 18, 25, 26, 27, 31],
      category: 'DRY',
      hint: 'Czym właściwie różnią się te dwa handlery?',
      description: 'DRY: parsowanie i walidacja ID oraz obsługa błędów są skopiowane — handlery różnią się tylko wywołaniem repo. Wydziel func projectID(r *http.Request) (int, error) albo wspólny handler przyjmujący akcję func(ctx, id) error.',
    },
    {
      lines: [30],
      category: 'semantyka',
      hint: 'Co, gdy klient przerwie żądanie DELETE?',
      description: 'Zignorowany kontekst żądania: context.Background() zamiast r.Context() — anulowanie żądania, timeouty i wartości z middleware (np. trace ID) nie docierają do repozytorium. Przekaż r.Context(), jak w Archive.',
    },
  ],
} satisfies Task;
