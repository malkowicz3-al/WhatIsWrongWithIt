import code from './go-06.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-06',
  language: 'go',
  title: 'Magazyn sesji w pamięci',
  summary: 'Store trzyma tokeny sesji z czasem wygaśnięcia, zwraca użytkownika po tokenie i czyści wygasłe wpisy.',
  code,
  bugs: [
    {
      lines: [20],
      category: 'nie działa',
      hint: 'Co jest w polu items zaraz po NewStore?',
      description: 'Mapa items nie jest tworzona, więc pierwszy Put robi panic: assignment to entry in nil map. Dodaj items: make(map[string]entry).',
    },
    {
      lines: [23],
      category: 'współbieżność',
      hint: 'Który mutex blokuje Put?',
      description: 'Receiver przez wartość kopiuje Store razem z sync.Mutex — Put blokuje kopię, więc nie chroni mapy przed Get/Cleanup (data race; go vet to zgłasza). Użyj func (s *Store) Put.',
    },
    {
      lines: [33],
      category: 'logika',
      hint: 'Kiedy sesja powinna być uznana za ważną?',
      description: 'Warunek jest odwrócony: ważna sesja (teraz przed expires) jest odrzucana, a wygasła akceptowana. Powinno być time.Now().After(e.expires).',
    },
    {
      lines: [40],
      category: 'współbieżność',
      hint: 'Kto zwalnia blokadę w Cleanup?',
      description: 'Brak Unlock — po pierwszym Cleanup każde kolejne Lock zawiesza się na zawsze (deadlock). Dodaj defer s.mu.Unlock().',
    },
  ],
} satisfies Task;
