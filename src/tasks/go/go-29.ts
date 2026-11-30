import code from './go-29.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-29',
  language: 'go',
  title: 'Przelew między kontami',
  summary: 'Serwis przelewa kwotę z jednego konta na drugie. Repozytorium blokuje oba konta na czas przelewu.',
  code,
  bugs: [
    {
      lines: [32],
      category: 'logika',
      hint: 'Saldo którego konta trzeba sprawdzić?',
      description: 'Zła zmienna: sprawdzane są środki na koncie docelowym zamiast źródłowego, więc można przelać więcej, niż jest na koncie. Powinno być if from.BalanceCents < amountCents.',
    },
    {
      lines: [26, 30],
      category: 'semantyka',
      hint: 'Czy wywołujący rozpozna „konto nie istnieje” przez errors.Is?',
      description: 'Opakowanie błędu przez %v: fmt.Errorf z %v spłaszcza błąd do tekstu, więc errors.Is(err, ErrAccountNotFound) u wywołującego przestaje działać. Użyj %w: fmt.Errorf("get source account: %w", err).',
    },
  ],
} satisfies Task;
