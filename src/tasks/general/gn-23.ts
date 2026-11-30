import code from './gn-23.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-23',
  language: 'general',
  title: 'Tabela ligowa',
  summary: 'Liga rejestruje wyniki meczów, przyznaje punkty za zwycięstwo i remis oraz zwraca listę drużyn i tabelę ligową.',
  code,
  bugs: [
    {
      lines: [12],
      category: 'semantyka',
      hint: 'Co się stanie po league.teams().append("New FC")?',
      description: 'Enkapsulacja: teams() zwraca wewnętrzną listę — dopisanie drużyny z zewnątrz omija inicjalizację punktów i standings wywraca się na brakującym kluczu. Zwracaj kopię (jak w konstruktorze).',
    },
    {
      lines: [23, 28],
      category: 'Clean Code',
      hint: 'Co znaczy standings(true) w miejscu wywołania?',
      description: 'Flaga w parametrze: best_first odwraca wynik i czyni wywołanie standings(true) nieczytelnym. Zwracaj tabelę w jednym naturalnym porządku (od lidera); kto potrzebuje odwrotnego — odwróci sam.',
    },
  ],
} satisfies Task;
