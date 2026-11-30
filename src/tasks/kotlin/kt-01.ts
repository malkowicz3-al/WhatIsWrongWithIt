import code from './kt-01.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-01',
  language: 'kotlin',
  title: 'Serwis klientów',
  summary: 'Serwis Spring pobiera klienta po ID, buduje jego nazwę wyświetlaną i listę e-maili aktywnych klientów.',
  code,
  bugs: [
    {
      lines: [19],
      category: 'wydajność',
      hint: 'Ile wierszy z bazy trzeba wczytać, żeby znaleźć jednego klienta?',
      description: 'findAll().filter { it.id == id } ładuje całą tabelę do pamięci. Użyj repository.findById(id).orElseThrow { CustomerNotFoundException(id) }.',
    },
    {
      lines: [24],
      category: 'nie działa',
      hint: 'Co, jeśli klient nie ustawił pseudonimu?',
      description: 'nickname jest nullable, więc !! rzuci NullPointerException. Użyj customer.nickname?.trim() ?: customer.email.',
    },
    {
      lines: [28],
      category: 'wydajność',
      hint: 'Gdzie odbywa się filtrowanie aktywnych klientów?',
      description: 'Filtrowanie w pamięci po findAll(). Dodaj zapytanie w repozytorium, np. fun findByActiveTrue(): List<Customer>.',
    },
  ],
} satisfies Task;
