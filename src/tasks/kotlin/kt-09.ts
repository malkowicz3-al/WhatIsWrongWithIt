import code from './kt-09.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-09',
  language: 'kotlin',
  title: 'Przelewy między kontami',
  summary: 'Serwis Spring wykonuje przelewy między kontami (pojedynczo i hurtowo) i zapisuje wpis audytu.',
  code,
  bugs: [
    {
      lines: [20],
      category: 'nie działa',
      hint: 'Czy wywołanie transfer z tej samej klasy przechodzi przez proxy Springa?',
      description: 'Self-invocation omija proxy, więc @Transactional na transfer nie działa przy transferAll. Przenieś @Transactional na transferAll albo wywołuj transfer z innego beana.',
    },
    {
      lines: [17, 32],
      category: 'nie działa',
      hint: 'Kto i kiedy ustawia auditUser?',
      description: 'lateinit var nigdy nie jest zainicjalizowane, więc odczyt rzuci UninitializedPropertyAccessException. Wstrzyknij wartość (np. @Value) albo bierz użytkownika z SecurityContext.',
    },
    {
      lines: [27, 29, 30],
      category: 'współbieżność',
      hint: 'Co jeśli dwa przelewy z tego samego konta przyjdą naraz?',
      description: 'Lost update: saldo jest odczytywane, sprawdzane i zapisywane bez blokady, więc dwa równoległe przelewy widzą to samo saldo i jeden nadpisuje drugi (można też zejść poniżej zera). @Transactional przed tym nie chroni. Użyj @Lock(PESSIMISTIC_WRITE) przy odczycie, @Version (optimistic locking) albo atomowego UPDATE ... SET balance = balance - :a WHERE id = :id AND balance >= :a.',
    },
    {
      lines: [35],
      category: 'wydajność',
      hint: 'Po co wczytywać wszystkie konta, żeby je policzyć?',
      description: 'findAll().size ładuje całą tabelę. Użyj accounts.count() (SELECT COUNT).',
    },
  ],
} satisfies Task;
