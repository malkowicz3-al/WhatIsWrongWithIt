import code from './go-07.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-07',
  language: 'go',
  title: 'Najszybszy kurs walut',
  summary: 'Funkcja odpytuje równolegle kilku dostawców kursów i zwraca pierwszy poprawny wynik.',
  code,
  bugs: [
    {
      lines: [41, 45],
      category: 'współbieżność',
      hint: 'Co robią pozostałe goroutine po zwróceniu pierwszego wyniku?',
      description: 'Kanał jest niebuforowany, a po pierwszym sukcesie nikt go już nie czyta — reszta goroutine wisi na zawsze na wysyłce (wyciek). Użyj make(chan quote, len(providers)).',
    },
    {
      lines: [24, 25],
      category: 'wydajność',
      hint: 'Co dzieje się z żądaniami po anulowaniu ctx?',
      description: 'fetch nie dostaje ctx, więc po anulowaniu lub po pierwszym wyniku żądania dalej trwają do timeoutu. Przekaż ctx i użyj http.NewRequestWithContext.',
    },
    {
      lines: [34],
      category: 'logika',
      hint: 'Co, jeśli dostawca zwróci 503 z JSON-em błędu?',
      description: 'Brak sprawdzenia resp.StatusCode — odpowiedź błędu dekoduje się bez błędu z Rate = 0 i zostaje zwrócona jako poprawny kurs. Sprawdź StatusCode == 200 przed dekodowaniem.',
    },
  ],
} satisfies Task;
