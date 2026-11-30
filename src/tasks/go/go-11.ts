import code from './go-11.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-11',
  language: 'go',
  title: 'Raport zamówień klientów',
  summary: 'Handler HTTP zwraca w JSON listę aktywnych klientów z liczbą i sumą ich zamówień.',
  code,
  bugs: [
    {
      lines: [23],
      category: 'nie działa',
      hint: 'Co dzieje się po wysłaniu odpowiedzi z błędem?',
      description: 'Brak return po http.Error — kod idzie dalej z rows == nil i robi panic na rows.Close(). Dodaj return.',
    },
    {
      lines: [36, 37],
      category: 'wydajność',
      hint: 'Ile zapytań wykona się dla 1000 klientów?',
      description: 'N+1 zapytań: osobne zapytanie o zamówienia dla każdego klienta, do tego przy otwartym rows (drugie połączenie z puli). Użyj jednego zapytania z JOIN i GROUP BY customer.',
    },
    {
      lines: [51],
      category: 'logika',
      hint: 'Czy nagłówek ustawiony po zapisaniu body coś zmieni?',
      description: 'Nagłówki trzeba ustawić przed pierwszym zapisem body — po Encode są już wysłane, więc Content-Type zostaje zignorowany. Przenieś w.Header().Set przed Encode.',
    },
  ],
} satisfies Task;
