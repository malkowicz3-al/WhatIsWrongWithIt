import code from './kt-02.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-02',
  language: 'kotlin',
  title: 'Statystyki płac',
  summary: 'Klasa liczy średnią pensję w dziale, znajduje najlepiej opłacanego pracownika i liczbę osób w dziale.',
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
  ],
} satisfies Task;
