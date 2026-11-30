import code from './kt-11.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-11',
  language: 'kotlin',
  title: 'Przelewy między kontami',
  summary: 'Konto pozwala wpłacać i wypłacać środki, lokata jest jego podklasą, a serwis przelewów przenosi kwotę z jednego konta na drugie.',
  code,
  bugs: [
    {
      lines: [17, 18, 19],
      category: 'SOLID',
      hint: 'Co się stanie, gdy TransferService dostanie lokatę jako konto źródłowe?',
      description: 'LSP: FixedDepositAccount nie da się użyć tam, gdzie oczekiwane jest Account — withdraw rzuca wyjątek, więc kod działający na Account wybucha. Lokata nie powinna dziedziczyć wypłacalnego konta: wydziel interfejs Withdrawable (implementuje go tylko zwykłe konto) albo osobną hierarchię.',
    },
  ],
} satisfies Task;
