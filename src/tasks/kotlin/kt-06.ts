import code from './kt-06.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-06',
  language: 'kotlin',
  title: 'Cache cen produktów',
  summary: 'Serwis Spring liczy cenę produktu w wybranej walucie i trzyma wyniki w cache w pamięci.',
  code,
  bugs: [
    {
      lines: [20, 27],
      category: 'logika',
      hint: 'Pytamy o cenę tego samego produktu w EUR, a potem w USD. Co dostaniemy za drugim razem?',
      description: 'Kluczem cache jest samo productId, więc cena w pierwszej walucie wraca dla wszystkich walut. Kluczem musi być para (productId, currency).',
    },
    {
      lines: [16],
      category: 'wydajność',
      hint: 'Ile wpisów może urosnąć w tym cache?',
      description: 'Cache bez limitu i bez wygasania rośnie w nieskończoność, a kursy się zmieniają. Użyj Caffeine z maximumSize i expireAfterWrite (albo @Cacheable z takim managerem).',
    },
    {
      lines: [17, 21],
      category: 'współbieżność',
      hint: 'Bean jest singletonem obsługującym wiele żądań naraz. Co z licznikiem?',
      description: 'cacheHits++ na zwykłym var z wielu wątków gubi inkrementacje. Użyj AtomicInteger (incrementAndGet).',
    },
  ],
} satisfies Task;
