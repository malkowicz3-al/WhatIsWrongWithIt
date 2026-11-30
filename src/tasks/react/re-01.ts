import code from './re-01.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-01',
  language: 'react',
  title: 'Pokój czatu',
  summary: 'Komponent łączy się z pokojem czatu przez WebSocket, wyświetla wiadomości i co 5 sekund odświeża liczbę osób online.',
  code,
  bugs: [
    {
      lines: [13, 14, 19],
      category: 'nie działa',
      hint: 'Co się dzieje z połączeniem przy zmianie pokoju albo odmontowaniu?',
      description: 'Efekt nie zwraca cleanupu, więc stare WebSockety zostają otwarte i dalej dopisują wiadomości. Dodaj return () => socket.close(); i wyczyść wiadomości przy zmianie pokoju.',
    },
    {
      lines: [32],
      category: 'logika',
      hint: 'Dla którego pokoju liczony jest stan online po zmianie roomId?',
      description: 'Pusta tablica zależności: interwał trzyma roomId z pierwszego renderu (stale closure). Dodaj roomId do zależności.',
    },
    {
      lines: [39],
      category: 'wydajność',
      hint: 'Jak React odróżnia elementy listy?',
      description: 'Brak key na <li> — React ostrzega i przy dopisywaniu źle uzgadnia elementy. Dodaj key={m.id}.',
    },
  ],
} satisfies Task;
