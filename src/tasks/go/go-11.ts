import code from './go-11.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-11',
  language: 'go',
  title: 'Zakładanie i edycja konta',
  summary: 'Serwis kont tworzy i aktualizuje konto po sprawdzeniu danych.',
  code,
  bugs: [
    {
      lines: [23, 24, 30, 31],
      category: 'DRY',
      hint: 'Co trzeba zmienić w dwóch miejscach, gdy dojdzie nowa reguła?',
      description: 'DRY: ta sama walidacja skopiowana w Create i Update — łatwo zmienić tylko jedną. Wydziel metodę func (a Account) Validate() error i wywołuj ją w obu miejscach.',
    },
    {
      lines: [20],
      category: 'semantyka',
      hint: 'Jakie publiczne metody ma Service?',
      description: 'Embedding jako dziedziczenie: osadzony Repository promuje swoje metody, więc svc.Insert(a) jest publiczną metodą serwisu i pozwala zapisać konto z pominięciem walidacji z Create. Trzymaj repozytorium w nieeksportowanym polu: type Service struct{ repo Repository }.',
    },
  ],
} satisfies Task;
