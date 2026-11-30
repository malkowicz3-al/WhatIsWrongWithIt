import code from './re-25.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-25',
  language: 'react',
  title: 'Podsumowanie zamówienia',
  summary: 'Komponent pokazuje sumę częściową, dostawę, rabat i kwotę końcową; kwoty przychodzą w groszach.',
  code,
  bugs: [
    {
      lines: [12, 13, 14, 15, 16, 17, 18, 19],
      category: 'DRY',
      hint: 'Co trzeba zmienić, żeby pokazać kwoty w euro?',
      description: 'DRY: ten sam sposób formatowania kwoty skopiowany cztery razy. Wydziel formatPrice(grosze) (np. new Intl.NumberFormat(\'pl-PL\', { style: \'currency\', currency: \'PLN\' })) i użyj go w każdym wierszu.',
    },
  ],
} satisfies Task;
