import code from './gn-22.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-22',
  language: 'general',
  title: 'Koszt zespołu',
  summary: 'Pracownik ma pensję miesięczną i premię procentową ustalaną przy zatrudnieniu; kierownik dostaje dodatkowy punkt procentowy premii za każdą podległą osobę. Funkcja liczy miesięczny koszt zespołu, czyli pensje plus premie.',
  code,
  bugs: [
    {
      lines: [4, 25],
      category: 'logika',
      hint: 'Jakim typem są tu kwoty?',
      description: 'Pieniądze jako float: pensje (5250.75), premie i suma w liczbach zmiennoprzecinkowych kumulują błędy zaokrągleń przy mnożeniu i sumowaniu. Trzymaj kwoty w groszach (int) albo w typie dziesiętnym z jawnym zaokrąglaniem.',
    },
    {
      lines: [30],
      category: 'logika',
      hint: 'Gdzie jest używana zmienna bonus?',
      description: 'Zła zmienna: do sumy dodawany jest bonus_percent (np. 10) zamiast wyliczonej premii bonus, która pozostaje nieużyta. Powinno być: total = total + salary + bonus.',
    },
    {
      lines: [5, 18, 19, 22],
      category: 'semantyka',
      hint: 'Czy self._reports istnieje, gdy Employee.init woła compute_bonus_percent?',
      description: 'Wywołanie metody nadpisywanej w konstruktorze: Employee.init woła compute_bonus_percent, które w Manager czyta self._reports — a to pole jest ustawiane dopiero po super().init(...). Tworzenie kierownika kończy się błędem (albo premią liczoną z niezainicjowanego stanu). Nie wołaj metod nadpisywalnych w konstruktorze — licz premię leniwie w bonus_percent() albo przekaż ją jako argument.',
    },
  ],
} satisfies Task;
