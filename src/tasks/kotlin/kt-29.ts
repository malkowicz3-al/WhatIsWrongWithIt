import code from './kt-29.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-29',
  language: 'kotlin',
  title: 'Opłata parkingowa',
  summary: 'Kalkulator liczy opłatę za parkowanie według stawki strefy — płaci się za każdą rozpoczętą godzinę.',
  code,
  bugs: [
    {
      lines: [14],
      category: 'logika',
      hint: 'Ile zapłaci kierowca, który parkował 50 minut?',
      description: 'Logika: toHours() obcina w dół, więc 50 minut kosztuje 0, a 1 h 59 min jak 1 h — wbrew zasadzie „każda rozpoczęta godzina”. Zaokrąglij w górę: (parked.seconds + 3599) / 3600.',
    },
    {
      lines: [12],
      category: 'Clean Code',
      hint: 'Do czego służy discountCode?',
      description: 'Martwy kod: parametr discountCode nie jest używany — wprowadza w błąd wywołujących, że rabat działa. Usuń go (albo zaimplementuj rabat, jeśli jest potrzebny).',
    },
    {
      lines: [4, 5],
      category: 'semantyka',
      hint: 'Co z hashCode, skoro equals jest nadpisany?',
      description: 'Kontrakt equals/hashCode: Zone nadpisuje equals bez hashCode, więc dwie równe strefy mają różne hashCode — HashMap szuka w złym kubełku i getValue rzuca wyjątek dla strefy z biletu. Nadpisz też hashCode albo po prostu użyj data class Zone(val code: String).',
    },
  ],
} satisfies Task;
