import code from './re-29.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-29',
  language: 'react',
  title: 'Urodziny w tym miesiącu',
  summary: 'Komponent pokazuje osoby, które obchodzą urodziny w bieżącym miesiącu; birthMonth ma wartości od 1 do 12.',
  code,
  bugs: [
    {
      lines: [8, 9],
      category: 'logika',
      hint: 'Jaką wartość zwraca getMonth() w styczniu?',
      description: 'Logika: off-by-one — getMonth() zwraca 0–11, a birthMonth to 1–12, więc pokazywani są solenizanci z poprzedniego miesiąca (a grudniowi nigdy). Użyj new Date().getMonth() + 1.',
    },
  ],
} satisfies Task;
