import code from './kt-26.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-26',
  language: 'kotlin',
  title: 'Monitoring temperatury',
  summary: 'Monitor sprawdza odczyt z czujnika: powyżej maksimum wysyła ostrzeżenie, a znacznie powyżej maksimum alarmuje dyżurnego.',
  code,
  bugs: [
    {
      lines: [15, 16],
      category: 'logika',
      hint: 'Czy alarm dla dyżurnego może się kiedykolwiek wykonać?',
      description: 'Logika: zła kolejność gałęzi when — każda temperatura powyżej maxTemp + CRITICAL_MARGIN spełnia już pierwszy warunek, więc alarm krytyczny jest nieosiągalny. Sprawdzaj najpierw próg krytyczny.',
    },
  ],
} satisfies Task;
