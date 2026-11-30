import code from './re-29.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-29',
  language: 'react',
  title: 'Urodziny w tym miesiącu',
  summary: 'Komponent pokazuje osoby, które obchodzą urodziny w bieżącym miesiącu (miesiąc urodzin zapisany jest jak w kalendarzu: 1 = styczeń, 12 = grudzień). Przy każdej osobie można zaznaczyć, że złożono jej już życzenia.',
  code,
  bugs: [
    {
      lines: [10, 11],
      category: 'logika',
      hint: 'Jaką wartość zwraca getMonth() w styczniu?',
      description: 'Logika: off-by-one — getMonth() zwraca 0–11, a birthMonth to 1–12, więc pokazywani są solenizanci z poprzedniego miesiąca (a grudniowi nigdy). Użyj new Date().getMonth() + 1.',
    },
    {
      lines: [15],
      category: 'semantyka',
      hint: 'Czy useState wykona się przy każdym renderze?',
      description: 'Hook po warunkowym return: gdy nikt nie ma urodzin, komponent kończy się przed useState, a gdy lista people się zmieni (np. doczyta z serwera), hook nagle jest wywoływany — zmienia się liczba hooków i React rzuca „Rendered more hooks than during the previous render”. Przenieś useState na początek komponentu, przed if.',
    },
  ],
} satisfies Task;
