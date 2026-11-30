import code from './go-21.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-21',
  language: 'go',
  title: 'Podatek od kwoty netto',
  summary: 'NetToGross dolicza podatek do kwoty netto.',
  code,
  bugs: [
    {
      lines: [3, 7, 8, 11, 13, 14, 17, 19, 23, 24],
      category: 'KISS',
      hint: 'Ile warstw potrzeba, żeby policzyć procent?',
      description: 'KISS: interfejs, fabryka i dwie struktury dla jednej stałej stawki procentowej. Wystarczy funkcja func NetToGross(netCents, ratePercent int64) int64 { return netCents + netCents*ratePercent/100 }.',
    },
    {
      lines: [20],
      category: 'semantyka',
      hint: 'Ile wynosi c.ratePercent / 100 dla stawki 23?',
      description: 'Dzielenie całkowite: przy int64 23 / 100 == 0, więc podatek zawsze wynosi 0. Najpierw mnóż, potem dziel: amountCents * c.ratePercent / 100.',
    },
  ],
} satisfies Task;
