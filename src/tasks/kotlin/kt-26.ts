import code from './kt-26.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-26',
  language: 'kotlin',
  title: 'Monitoring temperatury',
  summary: 'Monitor pobiera definicję czujnika i sprawdza odczyt: powyżej maksimum wysyła ostrzeżenie, a znacznie powyżej maksimum alarmuje dyżurnego.',
  code,
  bugs: [
    {
      lines: [18, 19],
      category: 'logika',
      hint: 'Czy alarm dla dyżurnego może się kiedykolwiek wykonać?',
      description: 'Logika: zła kolejność gałęzi when — każda temperatura powyżej maxTemp + CRITICAL_MARGIN spełnia już pierwszy warunek, więc alarm krytyczny jest nieosiągalny. Sprawdzaj najpierw próg krytyczny.',
    },
    {
      lines: [15],
      category: 'semantyka',
      hint: 'Czy getOrElse zapisuje coś w mapie?',
      description: 'Błędne użycie API: getOrElse tylko zwraca wartość z lambdy i nie dodaje jej do mapy — cache zawsze jest pusty i każdy odczyt odpytuje repozytorium. Użyj cache.getOrPut(reading.sensorId) { sensors.find(reading.sensorId) }.',
    },
  ],
} satisfies Task;
