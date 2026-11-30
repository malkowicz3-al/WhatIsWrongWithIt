import code from './kt-16.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-16',
  language: 'kotlin',
  title: 'Opłaty za przetrzymanie książek',
  summary: 'Kalkulator sprawdza, czy wypożyczona książka jest przetrzymana, i liczy opłatę za każdy dzień po terminie.',
  code,
  bugs: [
    {
      lines: [10],
      category: 'logika',
      hint: 'Kiedy isOverdue zwraca true?',
      description: 'Logika: odwrócone porównanie — książka oddana PRZED terminem jest uznawana za przetrzymaną, a spóźniona nie. Powinno być end.isAfter(loan.dueDate).',
    },
    {
      lines: [15],
      category: 'Clean Code',
      hint: 'Co oznacza 0.50?',
      description: 'Magiczna liczba: stawka za dzień zwłoki jest wpisana w kod. Wynieś ją do stałej FEE_PER_DAY (albo parametru konstruktora, jeśli ma być konfigurowalna).',
    },
    {
      lines: [14],
      category: 'semantyka',
      hint: 'Co, jeśli książka nie została jeszcze oddana?',
      description: 'Błędne użycie null-safety: returnedAt!! rzuca NullPointerException dla książki jeszcze nieoddanej — a to typowy przypadek przetrzymania. Typ LocalDate? i endOf już to obsługują; użyj endOf(loan, today) zamiast !!.',
    },
  ],
} satisfies Task;
