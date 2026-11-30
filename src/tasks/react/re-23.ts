import code from './re-23.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-23',
  language: 'react',
  title: 'Lista członków zespołu',
  summary: 'Lista pokazuje imiona i role kilkudziesięciu członków zespołu na podstawie ich ID.',
  code,
  bugs: [
    {
      lines: [14, 28],
      category: 'wydajność',
      hint: 'Ile zapytań poleci dla zespołu z 50 osób?',
      description: 'Wydajność: problem N+1 — każdy wiersz osobno pobiera swojego członka, więc lista z 50 osób to 50 zapytań. Pobierz wszystkich jednym żądaniem w TeamList (np. /api/members?ids=1,2,3) i przekaż do wierszy gotowe obiekty Member.',
    },
    {
      lines: [13, 18],
      category: 'semantyka',
      hint: 'Ile razy wykona się ten efekt dla jednego wiersza?',
      description: 'useEffect bez tablicy zależności: efekt uruchamia się po każdym renderze, a setMember z nowym obiektem z JSON-a wywołuje kolejny render — powstaje nieskończona pętla zapytań do API dla każdego wiersza. Dodaj zależności: }, [memberId]).',
    },
  ],
} satisfies Task;
