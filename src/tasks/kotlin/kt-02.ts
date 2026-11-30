import code from './kt-02.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-02',
  language: 'kotlin',
  title: 'Obsługa zamówień',
  summary: 'Serwis Spring zwraca oczekujące zamówienia z nazwą klienta i składa nowe zamówienie, zdejmując towar z magazynu.',
  code,
  bugs: [
    {
      lines: [27],
      category: 'wydajność',
      hint: 'Ile zapytań do bazy wykona się dla 500 oczekujących zamówień?',
      description: 'N+1: findById klienta w pętli po zamówieniach. Pobierz klientów hurtowo (customers.findAllById(ids) i mapa po id) albo użyj JOIN FETCH / projekcji.',
    },
    {
      lines: [33],
      category: 'nie działa',
      hint: 'Jakie wartości przyjmie i w ostatnim obrocie pętli?',
      description: '0..lines.size obejmuje lines.size, więc lines[i] rzuci IndexOutOfBoundsException. Użyj for (line in lines) albo lines.indices.',
    },
    {
      lines: [31, 32, 35, 38],
      category: 'logika',
      hint: 'Co zostanie w bazie, gdy dla trzeciej pozycji zabraknie towaru?',
      description: 'Brak @Transactional: zamówienie i wcześniejsze zmiany stanów zostają zapisane mimo wyjątku. Oznacz placeOrder adnotacją @Transactional. Sama transakcja nie wystarczy przy równoległych zamówieniach: odczyt i zmniejszenie stanu bez blokady to lost update (dwa zamówienia widzą ten sam stan), więc pobieraj pozycję magazynu z @Lock(PESSIMISTIC_WRITE) albo zmniejszaj stan atomowym UPDATE ... WHERE quantity >= :q.',
    },
  ],
} satisfies Task;
