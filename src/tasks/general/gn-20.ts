import code from './gn-20.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-20',
  language: 'general',
  title: 'Szyna zdarzeń',
  summary: 'Szyna zdarzeń pozwala zapisać wiele obserwatorów na zdarzenie (na stałe lub jednorazowo) i rozsyła im publikowane dane; jednorazowi obserwatorzy są wypisywani po pierwszym powiadomieniu.',
  code,
  bugs: [
    {
      lines: [12],
      category: 'logika',
      hint: 'Co się stanie z pierwszym obserwatorem po zapisaniu drugiego?',
      description: 'Nadpisanie zamiast dopisania: _add zastępuje całą listę obserwatorów nową jednoelementową listą, więc działa tylko ostatnio zapisany. Dopisuj: utwórz listę, jeśli jej brak, i wywołaj append.',
    },
    {
      lines: [16, 19],
      category: 'semantyka',
      hint: 'Po czym iteruje pętla, gdy z listy znika element?',
      description: 'Modyfikacja kolekcji podczas iteracji: usuwanie jednorazowych obserwatorów z listy, po której trwa pętla, pomija następny element (albo rzuca wyjątek). Iteruj po kopii listy albo zbuduj nową listę bez jednorazowych.',
    },
  ],
} satisfies Task;
