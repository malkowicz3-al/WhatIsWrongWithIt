import code from './kt-13.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-13',
  language: 'kotlin',
  title: 'Kupony rabatowe',
  summary: 'Serwis Spring weryfikuje kupon, nalicza procentowy rabat i zwiększa licznik użyć.',
  code,
  bugs: [
    {
      lines: [24],
      category: 'logika',
      hint: 'Ile wynosi 15 / 100 w Kotlinie?',
      description: 'Dzielenie Int przez Int daje 0, więc rabat zawsze wynosi 0. Użyj BigDecimal(coupon.percent).divide(BigDecimal(100)) albo movePointLeft(2).',
    },
    {
      lines: [28],
      category: 'logika',
      hint: 'Czy BigDecimal("0.00") == BigDecimal.ZERO?',
      description: 'equals w BigDecimal uwzględnia skalę, a wynik ma skalę 2, więc zawsze false. Użyj total.signum() == 0 albo compareTo(BigDecimal.ZERO) == 0.',
    },
    {
      lines: [19, 20],
      category: 'współbieżność',
      hint: 'Co się stanie, gdy dwóch klientów użyje ostatniego kuponu w tej samej chwili?',
      description: 'Odczyt i sprawdzenie limitu bez blokady: obie transakcje przejdą i licznik przekroczy maxUses. Użyj @Lock(PESSIMISTIC_WRITE), @Version albo UPDATE ... WHERE uses < max_uses.',
    },
  ],
} satisfies Task;
