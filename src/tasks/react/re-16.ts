import code from './re-16.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-16',
  language: 'react',
  title: 'Rozwijana sekcja',
  summary: 'Element akordeonu z nagłówkiem, który po kliknięciu pokazuje lub chowa treść. Po każdym kliknięciu informuje rodzica, czy sekcja jest teraz otwarta (rodzic zapisuje to w statystykach).',
  code,
  bugs: [
    {
      lines: [1, 3, 5, 6, 7, 8, 9, 20, 23, 32],
      category: 'KISS',
      hint: 'Ile stanu potrzebuje jeden przełącznik?',
      description: 'KISS: reducer z trzema akcjami (z czego dwie nieużywane) dla jednej wartości boolean. Wystarczy const [isOpen, setIsOpen] = useState(false) i onClick={() => setIsOpen(o => !o)}.',
    },
    {
      lines: [24],
      category: 'semantyka',
      hint: 'Jaką wartość ma state.isOpen zaraz po dispatch?',
      description: 'Odczyt stanu tuż po dispatch: dispatch nie zmienia state w bieżącym renderze (to migawka), więc onToggle dostaje stan sprzed kliknięcia — rodzic notuje „zamknięta”, gdy sekcja właśnie się otworzyła. Policz nową wartość raz i użyj jej w obu miejscach: const next = !isOpen; setIsOpen(next); onToggle(next).',
    },
  ],
} satisfies Task;
