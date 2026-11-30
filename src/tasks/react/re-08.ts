import code from './re-08.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-08',
  language: 'react',
  title: 'Stoper',
  summary: 'Stoper z przyciskami start/pauza i reset, wyświetlający czas w formacie mm:ss.',
  code,
  bugs: [
    {
      lines: [15, 18],
      category: 'nie działa',
      hint: 'Czy „Pause” faktycznie zatrzymuje odliczanie?',
      description: 'setInterval bez clearInterval: interwał działa po pauzie i po odmontowaniu, każde Start dokłada kolejny. Zapisz id i zwróć () => clearInterval(id).',
    },
    {
      lines: [16],
      category: 'logika',
      hint: 'Ile pokaże stoper po 10 sekundach?',
      description: 'Callback interwału widzi elapsed z renderu, w którym go utworzono (stale closure), więc ciągle ustawia tę samą wartość. Użyj setElapsed(e => e + 1).',
    },
    {
      lines: [4, 5],
      category: 'logika',
      hint: 'Co pokaże format(90)?',
      description: 'Minuty i sekundy są zamienione: minuty to Math.floor(totalSeconds / 60), sekundy to totalSeconds % 60.',
    },
  ],
} satisfies Task;
