import code from './re-20.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-20',
  language: 'react',
  title: 'Formularz adresu',
  summary: 'Formularz zbiera adres dostawy (ulica, miasto, kod pocztowy) i przekazuje go dalej. Kod pocztowy może zawierać tylko cyfry i myślnik (format 00-000).',
  code,
  bugs: [
    {
      lines: [31],
      category: 'logika',
      hint: 'Co się dzieje, gdy wpisujesz miasto?',
      description: 'Logika: błąd kopiuj-wklej — pole City aktualizuje street, więc wpisane miasto nadpisuje ulicę, a samo pole miasta się nie zmienia. Powinno być update(\'city\', e.target.value).',
    },
    {
      lines: [17, 32],
      category: 'semantyka',
      hint: 'Czy w polu ZIP da się wpisać litery?',
      description: 'Wyciek enkapsulacji: hook useAddress zwraca surowy setAddress, więc pole ZIP omija update i jego czyszczenie — da się wpisać „abc” albo 20 znaków. Hook powinien wystawiać tylko update (bez setAddress), a ZIP ma używać onChange={e => update(\'zip\', e.target.value)}.',
    },
  ],
} satisfies Task;
