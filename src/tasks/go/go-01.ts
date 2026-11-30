import code from './go-01.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-01',
  language: 'go',
  title: 'Klient prognozy pogody',
  summary: 'Klient HTTP pobiera prognozę dla miast i liczy średnią temperaturę.',
  code,
  bugs: [
    {
      lines: [20],
      category: 'nie działa',
      hint: 'Co się stanie z połączeniem po odczytaniu odpowiedzi?',
      description: 'Brak defer resp.Body.Close() po sprawdzeniu err — wyciek połączeń. Do tego http.Get używa klienta bez timeoutu; użyj &http.Client{Timeout: 5 * time.Second}.',
    },
    {
      lines: [30],
      category: 'logika',
      hint: 'Co, jeśli serwer zwróci niepoprawny JSON?',
      description: 'Błąd z Decode jest ignorowany, więc zwracana jest pusta prognoza z temperaturą 0. Sprawdź: if err := ...Decode(&f); err != nil { return nil, err }.',
    },
    {
      lines: [43],
      category: 'nie działa',
      hint: 'Co zwróci funkcja dla pustej listy miast?',
      description: 'Dzielenie przez zero dla pustego slice daje NaN. Zwróć błąd, gdy len(cities) == 0.',
    },
  ],
} satisfies Task;
