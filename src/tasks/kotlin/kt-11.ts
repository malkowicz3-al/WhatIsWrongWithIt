import code from './kt-11.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-11',
  language: 'kotlin',
  title: 'Przelewy między kontami',
  summary: 'Model kont bankowych: zwykłe konto z wpłatami i wypłatami, lokata terminowa oraz serwis przelewów między kontami.',
  code,
  bugs: [
    {
      lines: [18, 19, 20],
      category: 'SOLID',
      hint: 'Co się stanie, gdy TransferService dostanie lokatę jako konto źródłowe?',
      description: 'LSP: FixedDepositAccount nie da się użyć tam, gdzie oczekiwane jest Account — withdraw rzuca wyjątek, więc kod działający na Account wybucha. Lokata nie powinna dziedziczyć wypłacalnego konta: wydziel interfejs Withdrawable (implementuje go tylko zwykłe konto) albo osobną hierarchię.',
    },
    {
      lines: [4],
      category: 'semantyka',
      hint: 'Kto może zmienić saldo z pominięciem withdraw?',
      description: 'Enkapsulacja: balance ma publiczny setter, więc dowolny kod może ustawić saldo bezpośrednio, omijając walidację w withdraw (i blokadę wypłat z lokaty). Dodaj private set — saldo zmienia się tylko przez deposit/withdraw.',
    },
  ],
} satisfies Task;
