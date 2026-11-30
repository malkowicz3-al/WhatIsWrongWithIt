import code from './gn-19.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-19',
  language: 'general',
  title: 'Dziennik ocen',
  summary: 'Szkolny dziennik: uczeń zbiera oceny w skali 1–6, ma średnią i najlepszą ocenę; nauczyciel ma imię, e-mail i przedmiot.',
  code,
  bugs: [
    {
      lines: [20],
      category: 'logika',
      hint: 'Jaka jest średnia ucznia bez ocen?',
      description: 'Dzielenie przez zero: uczeń bez ocen (np. na początku roku) powoduje dzielenie przez len == 0. Obsłuż pustą listę (zwróć null albo rzuć czytelny wyjątek).',
    },
    {
      lines: [23, 24],
      category: 'wydajność',
      hint: 'Po co porządkować wszystkie oceny?',
      description: 'Sortowanie, by wziąć maksimum: O(n log n) i kopia listy zamiast max(self._grades) w O(n) (z obsługą pustej listy).',
    },
    {
      lines: [26],
      category: 'semantyka',
      hint: 'Czy nauczyciel jest uczniem?',
      description: 'Dziedziczenie zamiast właściwej relacji: Teacher dziedziczy po Student tylko po to, by dostać imię i e-mail — przy okazji ma oceny, average() i add_grade(). Relacja „jest” nie zachodzi; Teacher powinien dziedziczyć po Person.',
    },
  ],
} satisfies Task;
