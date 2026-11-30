import code from './gn-24.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-24',
  language: 'general',
  title: 'Konfiguracja aplikacji',
  summary: 'Konfiguracja wczytuje plik z liniami "klucz = wartość" i udostępnia wartości po kluczu; aplikacja pobiera z niej adres bazy danych.',
  code,
  bugs: [
    {
      lines: [6, 7, 17],
      category: 'semantyka',
      hint: 'Czy po utworzeniu obiektu można od razu go używać?',
      description: 'Sprzężenie czasowe: obiekt jest użyteczny dopiero po ręcznym wywołaniu load() — kolejność wywołań wymusza tylko komentarz. Wczytaj plik w konstruktorze albo w fabryce AppConfig.load(path), która zwraca gotowy obiekt.',
    },
    {
      lines: [18, 20, 25],
      category: 'Clean Code',
      hint: 'Co, jeśli wartością w pliku jest dosłownie "MISSING"?',
      description: 'Kody-stringi zamiast wyjątków: błędy są zwracane jako "NOT_LOADED"/"MISSING", mieszają się z prawdziwymi wartościami, a każdy wywołujący musi je porównywać. Rzucaj wyjątek (np. MissingConfigKey) albo zwracaj null / wartość domyślną.',
    },
  ],
} satisfies Task;
