import code from './re-06.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-06',
  language: 'react',
  title: 'Zakładki produktu',
  summary: 'Komponent pokazuje trzy zakładki z opisem, specyfikacją i opiniami o produkcie.',
  code,
  bugs: [
    {
      lines: [11, 12, 13, 14, 15, 16, 17, 18, 19],
      category: 'DRY',
      hint: 'Co trzeba zmienić, żeby dodać czwartą zakładkę?',
      description: 'DRY: trzy skopiowane przyciski różnią się tylko id i etykietą. Zdefiniuj listę TABS = [{ id: \'overview\', label: \'Overview\' }, ...] i wyrenderuj przyciski przez TABS.map(...) z key.',
    },
  ],
} satisfies Task;
