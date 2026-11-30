import code from './go-10.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-10',
  language: 'go',
  title: 'Portfel z przelewami',
  summary: 'Wallet przechowuje salda kont w pamięci i obsługuje wpłaty oraz przelewy między kontami.',
  code,
  bugs: [
    {
      lines: [12],
      category: 'logika',
      hint: 'Ile to jest 0.1 + 0.2 w float64?',
      description: 'Kwoty pieniężne we float64 gubią precyzję i po wielu operacjach salda się rozjeżdżają. Trzymaj kwoty w groszach jako int64 (albo typ decimal).',
    },
    {
      lines: [32],
      category: 'współbieżność',
      hint: 'Co może się wydarzyć między sprawdzeniem salda a odjęciem?',
      description: 'Saldo jest sprawdzane pod inną blokadą niż odejmowanie (check-then-act) — dwa równoległe przelewy mogą przejść i zrobić debet. Sprawdzaj saldo po w.mu.Lock(), bezpośrednio na w.balances.',
    },
    {
      lines: [25, 31],
      category: 'bezpieczeństwo',
      hint: 'Co, jeśli amount będzie ujemne?',
      description: 'Brak walidacji kwoty — przelew z ujemnym amount przenosi pieniądze z konta odbiorcy na nadawcę (a ujemna wpłata je zabiera). Odrzucaj amount <= 0.',
    },
  ],
} satisfies Task;
