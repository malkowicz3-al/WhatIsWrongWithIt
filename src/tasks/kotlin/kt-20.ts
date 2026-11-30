import code from './kt-20.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-20',
  language: 'kotlin',
  title: 'Realizacja kuponu',
  summary: 'Serwis nalicza procentowy rabat z kuponu, o ile kupon nie wygasł i ma jeszcze dostępne użycia.',
  code,
  bugs: [
    {
      lines: [11],
      category: 'logika',
      hint: 'Czy przejdzie kupon, który wygasł, ale ma jeszcze użycia?',
      description: 'Logika: zły operator — wyjątek leci tylko, gdy kupon jest jednocześnie wygasły i wykorzystany, więc przechodzi kupon spełniający tylko jeden z tych warunków. Powinno być expired || usedUp.',
    },
  ],
} satisfies Task;
