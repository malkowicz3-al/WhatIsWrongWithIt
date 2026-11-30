import code from './go-02.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-02',
  language: 'go',
  title: 'Eksport faktur do CSV',
  summary: 'Funkcja grupuje faktury według klienta i zapisuje każdą grupę do osobnego pliku CSV.',
  code,
  bugs: [
    {
      lines: [18],
      category: 'nie działa',
      hint: 'Jaki jest ostatni indeks, który odwiedzi pętla?',
      description: 'Warunek i <= len(invoices) wychodzi o jeden poza slice i kończy się panic: index out of range. Użyj i < len(invoices) albo range.',
    },
    {
      lines: [24],
      category: 'bezpieczeństwo',
      hint: 'Skąd pochodzi nazwa pliku?',
      description: 'Nazwa klienta trafia wprost do ścieżki — wartość typu "../../etc/x" zapisze plik poza katalogiem dir (path traversal). Użyj ID klienta albo zweryfikuj/oczyść nazwę (filepath.Base, sprawdzenie prefiksu).',
    },
    {
      lines: [28],
      category: 'wydajność',
      hint: 'Kiedy faktycznie wykona się defer?',
      description: 'defer w pętli zamyka pliki dopiero po wyjściu z funkcji — przy wielu klientach kończą się deskryptory, a błąd Close jest gubiony. Zamykaj plik w każdej iteracji (np. wydziel funkcję zapisującą jeden plik).',
    },
  ],
} satisfies Task;
