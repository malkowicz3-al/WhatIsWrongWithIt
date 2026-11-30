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
      lines: [11, 12, 13, 17, 24, 25, 26, 30],
      category: 'DRY',
      hint: 'Czym właściwie różnią się te dwa handlery?',
      description: 'DRY: parsowanie i walidacja ID oraz obsługa błędów są skopiowane — handlery różnią się tylko wywołaniem repo. Wydziel func projectID(r *http.Request) (int, error) albo wspólny handler przyjmujący akcję func(ctx, id) error.',
    },
  ],
} satisfies Task;
