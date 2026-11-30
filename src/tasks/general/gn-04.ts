import code from './gn-04.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-04',
  language: 'general',
  title: 'Graf znajomych',
  summary: 'Serwis społecznościowy przechowuje relacje znajomości, zwraca wspólnych znajomych dwóch osób i proponuje nowych znajomych (znajomych znajomych).',
  code,
  bugs: [
    {
      lines: [16],
      category: 'semantyka',
      hint: 'Czy odczyt znajomych zmienia graf?',
      description: 'Zapytanie z efektem ubocznym (CQS): friends_of dla nieznanego użytkownika dopisuje go do grafu — samo sprawdzenie tworzy „widmowych” użytkowników. Zwróć pusty zbiór bez modyfikowania stanu: self._friends.get(user, set()).',
    },
    {
      lines: [21, 22, 23],
      category: 'wydajność',
      hint: 'To są zbiory — czego tu nie wykorzystano?',
      description: 'O(n·m): zagnieżdżona pętla porównuje każdy z każdym, choć znajomi są zbiorami. Wystarczy przejść po jednym zbiorze i sprawdzać przynależność do drugiego (albo użyć przecięcia zbiorów) — O(n).',
    },
    {
      lines: [31],
      category: 'logika',
      hint: 'Kim jest znajomy mojego znajomego w najprostszym przypadku?',
      description: 'Nieobsłużony przypadek brzegowy: użytkownik jest znajomym swoich znajomych, więc trafia do własnych propozycji. Dodaj warunek candidate != user.',
    },
  ],
} satisfies Task;
