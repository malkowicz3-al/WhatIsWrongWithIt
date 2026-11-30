import code from './kt-20.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-20',
  language: 'kotlin',
  title: 'Realizacja kuponu',
  summary: 'Serwis nalicza procentowy rabat z kuponu, o ile kupon nie wygasł i ma jeszcze dostępne użycia, oraz generuje kody nowych kuponów.',
  code,
  bugs: [
    {
      lines: [12],
      category: 'logika',
      hint: 'Czy przejdzie kupon, który wygasł, ale ma jeszcze użycia?',
      description: 'Logika: zły operator — wyjątek leci tylko, gdy kupon jest jednocześnie wygasły i wykorzystany, więc przechodzi kupon spełniający tylko jeden z tych warunków. Powinno być expired || usedUp.',
    },
    {
      lines: [17, 20],
      category: 'semantyka',
      hint: 'Jakie liczby daje Random z tym samym ziarnem?',
      description: 'Stałe ziarno: Random(SEED) tworzony przy każdym wywołaniu z tym samym ziarnem zwraca zawsze tę samą liczbę — każdy nowy kupon ma identyczny kod. Użyj Random bez ziarna (Random.nextInt), a dla kodów kuponów najlepiej SecureRandom.',
    },
  ],
} satisfies Task;
