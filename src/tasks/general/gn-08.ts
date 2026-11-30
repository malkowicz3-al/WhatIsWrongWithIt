import code from './gn-08.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-08',
  language: 'general',
  title: 'Statystyki pomiarów',
  summary: 'Seria pomiarów zbiera wartości z jednego czujnika i liczy ich średnią oraz wariancję; każdy czujnik ma własną serię.',
  code,
  bugs: [
    {
      lines: [11, 18],
      category: 'logika',
      hint: 'Co zwróci mean() dla serii bez pomiarów?',
      description: 'Dzielenie przez zero: dla pustej serii mean i variance dzielą przez len(self._values) == 0. Obsłuż pustą serię jawnie (wyjątek z czytelnym komunikatem albo null).',
    },
    {
      lines: [16],
      category: 'wydajność',
      hint: 'Ile razy liczona jest średnia?',
      description: 'Ponowne liczenie w pętli: self.mean() jest liczona od nowa dla każdego elementu — O(n²). Policz średnią raz przed pętlą.',
    },
    {
      lines: [2],
      category: 'semantyka',
      hint: 'Do kogo należy lista _values?',
      description: 'Pole statyczne (współdzielone przez wszystkie serie) zamiast pola instancji: static _values to jedna lista dla całej klasy — pomiary jednego czujnika trafiają do średniej każdego innego. Twórz listę w init: self._values = [].',
    },
  ],
} satisfies Task;
