import code from './re-13.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-13',
  language: 'react',
  title: 'Tabela pracowników',
  summary: 'Tabela pracowników sortowana po klikniętej kolumnie, z możliwością zaznaczania wierszy.',
  code,
  bugs: [
    {
      lines: [16],
      category: 'logika',
      hint: 'Co zwraca komparator, gdy a jest mniejsze od b?',
      description: 'Komparator nigdy nie zwraca wartości ujemnej, więc sortowanie jest niepoprawne. Dla liczb a - b, dla tekstów a.localeCompare(b).',
    },
    {
      lines: [39],
      category: 'wydajność',
      hint: 'Jak React dopasuje wiersze po zmianie sortowania?',
      description: 'Indeks jako key przy sortowanej liście — React uzgadnia wiersze po pozycji, przepisuje je i myli stan DOM. Użyj key={e.id}.',
    },
    {
      lines: [41],
      category: 'logika',
      hint: 'Zaznacz pracownika i zmień sortowanie — kto jest zaznaczony?',
      description: 'Zaznaczenie trzymane po indeksie wiersza, więc po zmianie sortowania wskazuje innych pracowników. Przechowuj e.id: selected.has(e.id), toggle(e.id).',
    },
  ],
} satisfies Task;
