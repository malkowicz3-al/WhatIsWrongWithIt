import code from './gn-06.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-06',
  language: 'general',
  title: 'Kolejka zadań',
  summary: 'Kolejka przyjmuje zadania z priorytetem, a pracownik w pętli pobiera zadanie o najwyższym priorytecie i je wykonuje, dopóki kolejka nie będzie pusta.',
  code,
  bugs: [
    {
      lines: [3],
      category: 'semantyka',
      hint: 'Czy push to jedyny sposób dodania zadania?',
      description: 'Enkapsulacja: publiczne mutowalne pole jobs pozwala dopisać zadanie z pominięciem walidacji w push (np. z ujemnym priorytetem) albo wyczyścić kolejkę z zewnątrz. Zrób pole prywatne (_jobs).',
    },
    {
      lines: [12, 21],
      category: 'Clean Code',
      hint: 'Co zwraca pop_next — zadanie czy tekst?',
      description: 'Kod-string zamiast wartości/wyjątku: pop_next zwraca raz zadanie, raz napis "EMPTY", a wywołujący musi porównywać stringi. Zwracaj null (lub rzucaj wyjątek / dodaj is_empty()).',
    },
    {
      lines: [13, 14],
      category: 'wydajność',
      hint: 'Po co sortować całą listę?',
      description: 'Sortowanie po to, by wziąć maksimum: O(n log n) i kopia listy przy każdym pobraniu. Wystarczy max po priorytecie w O(n), a przy dużej kolejce — kopiec (kolejka priorytetowa).',
    },
  ],
} satisfies Task;
