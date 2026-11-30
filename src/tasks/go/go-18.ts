import code from './go-18.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-18',
  language: 'go',
  title: 'Bilans księgi',
  summary: 'Ledger przyjmuje wpisy księgowe, a Calc sumuje osobno przychody i wydatki z listy wpisów.',
  code,
  bugs: [
    {
      lines: [14, 15, 16, 23],
      category: 'Clean Code',
      hint: 'Co zwraca Calc i która wartość jest którą?',
      description: 'Złe nazwy: Calc, l, a, b, x nic nie mówią, a dwa nienazwane int64 łatwo zamienić miejscami. Nazwij np. func Totals(entries []Entry) (incomeCents, expenseCents int64) albo zwróć strukturę Balance.',
    },
    {
      lines: [10, 11],
      category: 'semantyka',
      hint: 'Na czym operuje Add?',
      description: 'Receiver przez wartość: Add dostaje kopię Ledger, więc dopisany wpis ginie po powrocie z metody. Użyj receivera wskaźnikowego: func (l *Ledger) Add(e Entry).',
    },
  ],
} satisfies Task;
