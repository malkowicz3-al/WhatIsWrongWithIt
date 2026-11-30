import code from './gn-05.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-05',
  language: 'general',
  title: 'Pamięć podręczna użytkowników',
  summary: 'Funkcje pobierają użytkownika z bazy z pamięcią podręczną ważną przez 5 minut i pozwalają unieważnić wpis po zmianie danych.',
  code,
  bugs: [
    {
      lines: [2],
      category: 'semantyka',
      hint: 'Kto jeszcze widzi i zmienia ten słownik?',
      description: 'Globalny stan współdzielony: CACHE jest globalną mutowalną zmienną — współdzielona przez cały program, trudna do testowania i niebezpieczna przy wielu wątkach. Zamknij cache w obiekcie (np. UserCache) wstrzykiwanym tam, gdzie jest potrzebny.',
    },
    {
      lines: [7],
      category: 'logika',
      hint: 'Które wpisy są zwracane z cache?',
      description: 'Odwrócone porównanie: z cache zwracane są tylko wpisy STARSZE niż TTL, a świeże i tak idą do bazy. Powinno być: if now() - entry.saved_at < TTL_SECONDS.',
    },
    {
      lines: [10],
      category: 'Clean Code',
      hint: 'Dlaczego TTL ma nazwę, a ten limit nie?',
      description: 'Magiczna liczba: limit rozmiaru cache 1000 jest wpisany na sztywno. Wydziel stałą, np. MAX_CACHE_ENTRIES, tak jak TTL_SECONDS.',
    },
  ],
} satisfies Task;
