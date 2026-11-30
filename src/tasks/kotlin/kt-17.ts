import code from './kt-17.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-17',
  language: 'kotlin',
  title: 'Raport aktywności',
  summary: 'Raport zlicza zdarzenia audytowe użytkowników od podanej chwili i zwraca najbardziej aktywnych użytkowników, także z ostatnich 7 dni.',
  code,
  bugs: [
    {
      lines: [9, 10, 11, 12],
      category: 'Clean Code',
      hint: 'Co robi proc i co znaczą l, d, tmp, res?',
      description: 'Złe nazwy: proc, l, d, tmp, res nic nie mówią — trzeba czytać ciało metody, żeby zrozumieć, co robi. Np. countByUser(events, since), a zmienne pośrednie usuń: events.filter { it.at.isAfter(since) }.groupingBy { it.userId }.eachCount().',
    },
    {
      lines: [20, 21],
      category: 'Clean Code',
      hint: 'Kto wywołuje formatLegacy?',
      description: 'Martwy kod: prywatna metoda formatLegacy nie jest nigdzie używana. Usuń ją — historia zostaje w gicie.',
    },
    {
      lines: [7, 18],
      category: 'semantyka',
      hint: 'Kiedy liczony jest weekAgo?',
      description: 'Wartość liczona raz: weekAgo jest wyliczany przy tworzeniu obiektu, więc z każdym dniem działania „ostatnie 7 dni” obejmuje coraz dłuższy okres. Licz granicę przy każdym wywołaniu: Instant.now().minus(Duration.ofDays(7)) (najlepiej z wstrzykniętego Clock).',
    },
  ],
} satisfies Task;
