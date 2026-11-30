import code from './gn-21.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-21',
  language: 'general',
  title: 'Termostat',
  summary: 'Termostat to urządzenie, które można wyłączyć. Gdy jest włączony, dostaje odczyty temperatury z czujnika, włącza ogrzewanie poniżej zadanej temperatury i wyłącza je po jej osiągnięciu; każdy odczyt zapisuje do pliku logu.',
  code,
  bugs: [
    {
      lines: [26],
      category: 'logika',
      hint: 'Co się stanie przy odczycie 21.3, gdy cel to 21.0?',
      description: 'Zły warunek wyłączenia: grzałka wyłącza się tylko przy temperature == self._target, a gałęzi dla temperatury powyżej celu nie ma. Odczyty są ułamkowe (20.7, 21.3) i prawie nigdy nie trafiają dokładnie w cel, więc ogrzewanie grzeje dalej po jego przekroczeniu. Wyłączaj przy temperature >= self._target (najlepiej z histerezą).',
    },
    {
      lines: [16],
      category: 'SOLID',
      hint: 'Dlaczego grzałka przychodzi z zewnątrz, a logger nie?',
      description: 'DIP: termostat sam tworzy konkretny FileLogger z zaszytą ścieżką — trudno go testować i zmienić sposób logowania. Wstrzyknij logger przez konstruktor, tak jak heater.',
    },
    {
      lines: [13],
      category: 'semantyka',
      hint: 'Kto ustawia _name i _enabled termostatu?',
      description: 'Nadpisany konstruktor bez wywołania bazowego: Thermostat.init nie woła super().init(name), więc pola Device (_name, _enabled) nie istnieją — pierwszy odczyt wywraca się w is_enabled(), a parametr name jest ignorowany. Dodaj super().init(name) na początku init.',
    },
  ],
} satisfies Task;
