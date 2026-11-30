import code from './gn-11.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-11',
  language: 'general',
  title: 'Rezerwacja pokoju hotelowego',
  summary: 'Funkcja rezerwuje pokój w hotelu: liczy cenę za wszystkie noce pobytu, nalicza rabat dla stałych gości i zapisuje rezerwację.',
  code,
  bugs: [
    {
      lines: [7, 16, 17],
      category: 'Clean Code',
      hint: 'Ile argumentów trzeba podać we właściwej kolejności?',
      description: 'Długa lista parametrów: 9 argumentów (w tym dwa boole obok siebie) łatwo pomylić. Zgrupuj je w obiekty, np. Guest(name, email, phone) i Stay(room_id, check_in, check_out, extras) / ReservationRequest.',
    },
    {
      lines: [13],
      category: 'wydajność',
      hint: 'Ile zapytań do bazy wykona tygodniowy pobyt?',
      description: 'Zapytanie w pętli: ten sam pokój jest pobierany z bazy dla każdej nocy. Pobierz pokój raz przed pętlą (a cenę policz jako nights * room.nightly_rate_cents).',
    },
    {
      lines: [5, 15],
      category: 'semantyka',
      hint: 'Czy wywołujący zobaczy obniżoną cenę?',
      description: 'Przekazanie przez wartość: apply_loyalty_discount przypisuje nową wartość do lokalnego parametru price_cents — total_cents w book_room się nie zmienia, rabat nigdy nie działa. Funkcja powinna zwracać nową cenę: total_cents = apply_loyalty_discount(...).',
    },
  ],
} satisfies Task;
