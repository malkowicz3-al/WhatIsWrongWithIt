import code from './re-20.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-20',
  language: 'react',
  title: 'Formularz adresu',
  summary: 'Formularz zbiera adres dostawy (ulica, miasto, kod pocztowy) i przekazuje go dalej.',
  code,
  bugs: [
    {
      lines: [24],
      category: 'logika',
      hint: 'Co się dzieje, gdy wpisujesz miasto?',
      description: 'Logika: błąd kopiuj-wklej — pole City aktualizuje street, więc wpisane miasto nadpisuje ulicę, a samo pole miasta się nie zmienia. Powinno być update(\'city\', e.target.value).',
    },
  ],
} satisfies Task;
