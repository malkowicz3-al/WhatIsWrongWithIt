import code from './re-10.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-10',
  language: 'react',
  title: 'Okno modalne',
  summary: 'Uniwersalne okno modalne z tytułem, treścią i przyciskiem zamknięcia, w kilku wariantach kolorystycznych i rozmiarach.',
  code,
  bugs: [
    {
      lines: [7, 8, 9, 10, 13, 16, 17, 18, 19],
      category: 'Clean Code',
      hint: 'Co się stanie, gdy ktoś poda jednocześnie isDanger i isWarning?',
      description: 'Clean Code: booleany-flagi sterujące wyglądem — pozwalają na sprzeczne kombinacje (isSmall + isLarge) i rosną z każdym wariantem. Zastąp je dwoma propsami z unią: variant: \'default\' | \'warning\' | \'danger\' i size: \'small\' | \'medium\' | \'large\'.',
    },
  ],
} satisfies Task;
