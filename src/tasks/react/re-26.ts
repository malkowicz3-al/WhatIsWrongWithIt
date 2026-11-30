import code from './re-26.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-26',
  language: 'react',
  title: 'Przyciski',
  summary: 'Zestaw przycisków aplikacji w trzech odmianach: główny, drugorzędny i niebezpieczny.',
  code,
  bugs: [
    {
      lines: [8, 9, 10, 12, 13, 14, 16, 17, 18],
      category: 'DRY',
      hint: 'Czym różnią się te trzy komponenty?',
      description: 'DRY: trzy skopiowane komponenty różnią się tylko klasą CSS — każdą zmianę (np. dodanie disabled) trzeba wprowadzać trzy razy. Jeden komponent Button z propem variant: \'primary\' | \'secondary\' | \'danger\' i className={`btn btn-${variant}`}.',
    },
  ],
} satisfies Task;
