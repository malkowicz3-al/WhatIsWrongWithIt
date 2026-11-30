import code from './kt-02.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-02',
  language: 'kotlin',
  title: 'Statystyki płac',
  summary: 'Klasa liczy średnią pensję w dziale, znajduje najlepiej opłacanego pracownika i liczbę osób w dziale oraz zwraca pensję pracownika o podanym imieniu.',
  code,
  bugs: [
    {
      lines: [8],
      category: 'logika',
      hint: 'Przez co dzielona jest suma pensji działu?',
      description: 'Logika: suma pensji działu dzielona jest przez liczbę WSZYSTKICH pracowników, więc średnia wychodzi zaniżona. Dziel przez inDepartment.size albo użyj inDepartment.map { it.salary }.average().',
    },
    {
      lines: [11],
      category: 'wydajność',
      hint: 'Czy trzeba sortować całą listę, żeby znaleźć maksimum?',
      description: 'Wydajność: sortowanie O(n log n) i kopia listy tylko po to, by wziąć pierwszy element. Użyj employees.maxByOrNull { it.salary } (O(n)).',
    },
    {
      lines: [16],
      category: 'semantyka',
      hint: 'Czy first kiedykolwiek zwróci null?',
      description: 'Błędne użycie API: first rzuca NoSuchElementException, gdy nic nie pasuje — nigdy nie zwraca null, więc ?: return null jest martwe, a metoda zamiast null kończy się wyjątkiem. Użyj employees.firstOrNull { it.name == name }?.salary.',
    },
  ],
} satisfies Task;
