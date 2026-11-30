import code from './re-11.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-11',
  language: 'react',
  title: 'Edycja profilu',
  summary: 'Formularz edycji imienia i e-maila wybranego użytkownika, zapisywany przez PUT do API.',
  code,
  bugs: [
    {
      lines: [14, 15],
      category: 'nie działa',
      hint: 'Czy wpisywane znaki pojawiają się w polu?',
      description: 'Mutacja obiektu stanu (i przy okazji propsa user) i setDraft z tą samą referencją — React nie renderuje ponownie. Użyj setDraft(prev => ({ ...prev, [field]: value })).',
    },
    {
      lines: [10],
      category: 'logika',
      hint: 'Wybierz innego użytkownika na liście — co pokaże formularz?',
      description: 'useState(user) bierze wartość tylko przy montowaniu; zmiana propsa user nie odświeża draftu. Renderuj z key={user.id} w rodzicu albo resetuj draft przy zmianie user.id.',
    },
    {
      lines: [36],
      category: 'współbieżność',
      hint: 'Co się stanie przy szybkim podwójnym kliknięciu „Save”?',
      description: 'Przycisk nie jest blokowany podczas zapisu — leci kilka równoległych PUT. Dodaj disabled={saving}.',
    },
  ],
} satisfies Task;
