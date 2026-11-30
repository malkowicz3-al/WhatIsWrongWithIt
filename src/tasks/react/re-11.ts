import code from './re-11.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-11',
  language: 'react',
  title: 'Tabela klientów',
  summary: 'Tabela pokazuje kilkuset klientów z liczbą zamówień i sumą wydatków, wyliczanymi z listy kilkudziesięciu tysięcy zamówień.',
  code,
  bugs: [
    {
      lines: [22, 23],
      category: 'wydajność',
      hint: 'Ile razy przechodzimy przez całą listę zamówień?',
      description: 'Wydajność: dla każdego klienta cała lista zamówień jest filtrowana dwa razy (klienci × zamówienia przy każdym renderze). Policz raz w useMemo mapę customerId → { count, spent } jednym przejściem po orders i w wierszu tylko z niej odczytuj.',
    },
  ],
} satisfies Task;
