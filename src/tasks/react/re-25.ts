import code from './re-25.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-25',
  language: 'react',
  title: 'Podsumowanie zamówienia',
  summary: 'Komponent pokazuje sumę częściową, dostawę, rabat i kwotę końcową; kwoty przychodzą w groszach. Rabat nie może być większy niż suma częściowa.',
  code,
  bugs: [
    {
      lines: [14, 15, 16, 17, 18, 19, 20, 21],
      category: 'DRY',
      hint: 'Co trzeba zmienić, żeby pokazać kwoty w euro?',
      description: 'DRY: ten sam sposób formatowania kwoty skopiowany cztery razy. Wydziel formatPrice(grosze) (np. new Intl.NumberFormat(\'pl-PL\', { style: \'currency\', currency: \'PLN\' })) i użyj go w każdym wierszu.',
    },
    {
      lines: [8],
      category: 'semantyka',
      hint: 'Do kogo należy obiekt props?',
      description: 'Modyfikacja propsów: props są tylko do odczytu — w trybie deweloperskim React zamraża obiekt props, więc przypisanie rzuca TypeError i komponent się wywraca (a gdyby przeszło, zmiana i tak nie dotarłaby do rodzica). Wylicz lokalną wartość: const discount = Math.min(props.discount, props.subtotal).',
    },
  ],
} satisfies Task;
