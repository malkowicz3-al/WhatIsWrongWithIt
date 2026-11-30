import code from './re-16.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-16',
  language: 'react',
  title: 'Rozwijana sekcja',
  summary: 'Element akordeonu z nagłówkiem, który po kliknięciu pokazuje lub chowa treść.',
  code,
  bugs: [
    {
      lines: [1, 3, 5, 6, 7, 8, 9, 14, 18, 21],
      category: 'KISS',
      hint: 'Ile stanu potrzebuje jeden przełącznik?',
      description: 'KISS: reducer z trzema akcjami (z czego dwie nieużywane) dla jednej wartości boolean. Wystarczy const [isOpen, setIsOpen] = useState(false) i onClick={() => setIsOpen(o => !o)}.',
    },
  ],
} satisfies Task;
