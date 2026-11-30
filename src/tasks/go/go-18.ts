import code from './go-18.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-18',
  language: 'go',
  title: 'Bilans księgi',
  summary: 'Funkcja sumuje osobno przychody i wydatki z listy wpisów księgowych.',
  code,
  bugs: [
    {
      lines: [8, 9, 10, 17],
      category: 'Clean Code',
      hint: 'Co zwraca Calc i która wartość jest którą?',
      description: 'Złe nazwy: Calc, l, a, b, x nic nie mówią, a dwa nienazwane int64 łatwo zamienić miejscami. Nazwij np. func Totals(entries []Entry) (incomeCents, expenseCents int64) albo zwróć strukturę Balance.',
    },
  ],
} satisfies Task;
