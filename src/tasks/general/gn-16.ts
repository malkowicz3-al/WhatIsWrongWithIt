import code from './gn-16.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-16',
  language: 'general',
  title: 'Urządzenia biurowe',
  summary: 'Biuro obsługuje urządzenia przez wspólny interfejs (drukowanie, skanowanie, fax); drukarka liczy wydrukowane strony, a raport miesięczny sumuje strony ze wszystkich urządzeń.',
  code,
  bugs: [
    {
      lines: [1, 13, 14, 16, 17],
      category: 'SOLID',
      hint: 'Ile metod interfejsu drukarka naprawdę implementuje?',
      description: 'ISP: jeden „gruby” interfejs zmusza zwykłą drukarkę do implementowania skanowania i faksu przez rzucanie wyjątków. Rozbij na Printer, Scanner, Fax — urządzenie implementuje tylko to, co umie.',
    },
    {
      lines: [8, 22, 23],
      category: 'semantyka',
      hint: 'Kto może zmienić licznik stron?',
      description: 'Enkapsulacja: publiczne mutowalne pole pages_printed jest odczytywane i zerowane z zewnątrz — każdy może je nadpisać, a raport po cichu kasuje liczniki. Zrób pole prywatne, wystaw pages_printed() i jawną metodę reset_counter() (albo raport bez efektu ubocznego).',
    },
  ],
} satisfies Task;
