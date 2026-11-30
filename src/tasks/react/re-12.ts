import code from './re-12.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-12',
  language: 'react',
  title: 'Nieskończony feed',
  summary: 'Feed wpisów, który dociąga kolejną stronę, gdy użytkownik przewinie blisko dołu strony.',
  code,
  bugs: [
    {
      lines: [39, 40],
      category: 'wydajność',
      hint: 'Ile listenerów scroll jest na window po kilku renderach?',
      description: 'Efekt bez tablicy zależności i bez cleanupu dodaje nowy listener przy każdym renderze i nigdy go nie usuwa. Zwróć () => window.removeEventListener("scroll", onScroll).',
    },
    {
      lines: [15],
      category: 'współbieżność',
      hint: 'Ile żądań poleci, gdy scroll odpali kilka zdarzeń pod rząd?',
      description: 'Brak blokady na czas ładowania — kilka równoległych żądań o tę samą stronę daje zduplikowane wpisy. Sprawdzaj if (loading || !hasMore) return (najlepiej przez ref).',
    },
    {
      lines: [12, 20],
      category: 'logika',
      hint: 'Kiedy feed uzna, że wpisów już nie ma?',
      description: 'setHasMore nigdy nie jest wywoływane, więc po ostatniej stronie komponent w kółko pyta API. Ustaw setHasMore(next.length > 0) po pobraniu.',
    },
  ],
} satisfies Task;
