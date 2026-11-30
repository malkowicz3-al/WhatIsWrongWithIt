import code from './go-27.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-27',
  language: 'go',
  title: 'Najnowsze zdarzenia',
  summary: 'Handler udostępnia historię zdarzeń, a Latest zwraca ostatnie n zdarzeń; handler pokazuje je od najnowszego.',
  code,
  bugs: [
    {
      lines: [24],
      category: 'logika',
      hint: 'Ile elementów zwróci Latest(events, 2, false)?',
      description: 'Off-by-one: events[len(events)-n-1:] zwraca n+1 elementów, a dla n == len(events) indeks -1 powoduje panic. Powinno być events[len(events)-n:].',
    },
    {
      lines: [20, 25, 32],
      category: 'Clean Code',
      hint: 'Co znaczy true w wywołaniu Latest?',
      description: 'Flaga bool w parametrze: Latest(h.events, h.pageSize, true) nic nie mówi, a funkcja robi dwie rzeczy. Usuń flagę — wywołujący, który chce odwrotnej kolejności, sam zrobi slices.Reverse (albo osobna funkcja LatestNewestFirst).',
    },
    {
      lines: [16],
      category: 'semantyka',
      hint: 'Co może zrobić wywołujący ze zwróconym slice?',
      description: 'Enkapsulacja: Events zwraca wewnętrzny slice, więc wywołujący może nadpisać lub posortować historię handlera (wspólna tablica bazowa). Zwracaj kopię: return slices.Clone(h.events).',
    },
  ],
} satisfies Task;
