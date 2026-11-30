import code from './kt-21.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-21',
  language: 'kotlin',
  title: 'Cena pobytu w hotelu',
  summary: 'Klasa liczy cenę pobytu: koszt pokoju za każdą noc oraz opcjonalnie opłatę miejscową za każdego gościa i noc; w wysokim sezonie cena pokoju rośnie o dopłatę procentową.',
  code,
  bugs: [
    {
      lines: [17],
      category: 'logika',
      hint: 'Przez co mnożona jest cena za noc?',
      description: 'Logika: zła zmienna — cena pokoju za noc mnożona jest przez liczbę gości zamiast liczby nocy. Powinno być stay.room.pricePerNight * nights.',
    },
    {
      lines: [13, 18],
      category: 'Clean Code',
      hint: 'Co oznacza total(stay, false) w miejscu wywołania?',
      description: 'Flaga Boolean w parametrze: metoda robi dwie różne rzeczy zależnie od flagi, a wywołanie jest nieczytelne. Rozdziel na roomCost(stay) i cityTax(stay) (total = suma obu).',
    },
    {
      lines: [9, 24],
      category: 'semantyka',
      hint: 'Co widzi seasonFactor wywołane z konstruktora klasy bazowej?',
      description: 'Metoda nadpisywalna wołana w konstruktorze: inicjalizacja priceFactor w StayPricing wywołuje seasonFactor() z HighSeasonPricing, zanim podklasa zainicjalizuje surcharge — pole jest jeszcze null, więc utworzenie HighSeasonPricing kończy się NullPointerException. Nie wołaj open metod przy inicjalizacji: wołaj seasonFactor() w total albo przekaż współczynnik przez konstruktor.',
    },
  ],
} satisfies Task;
