import code from './kt-12.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-12',
  language: 'kotlin',
  title: 'Szyna zdarzeń zamówień',
  summary: 'Komponent rozsyła zdarzenia zamówień z Kafki do zarejestrowanych listenerów, pomijając duplikaty.',
  code,
  bugs: [
    {
      lines: [1, 19],
      category: 'logika',
      hint: 'Jak porównywane są dwa obiekty OrderEvent?',
      description: 'OrderEvent to zwykła klasa, więc == porównuje referencje; ponownie dostarczone zdarzenie po deserializacji nigdy nie jest duplikatem. Porównuj event.id (albo zrób data class).',
    },
    {
      lines: [26],
      category: 'nie działa',
      hint: 'Co się stanie przy usuwaniu z listy w trakcie iteracji po niej?',
      description: 'listeners.remove w pętli for rzuci ConcurrentModificationException. Użyj listeners.removeIf { !it.isActive() } przed pętlą albo iteratora.',
    },
    {
      lines: [29],
      category: 'logika',
      hint: 'Co dostaną pozostałe listenery, gdy jeden rzuci wyjątek?',
      description: 'Wyjątek z jednego listenera przerywa pętlę i kolejne nie dostają zdarzenia. Opakuj onEvent w try/catch z logowaniem błędu.',
    },
  ],
} satisfies Task;
