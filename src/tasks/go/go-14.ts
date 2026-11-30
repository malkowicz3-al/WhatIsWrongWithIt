import code from './go-14.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-14',
  language: 'go',
  title: 'Import kontaktów z CSV',
  summary: 'Handler HTTP wczytuje plik CSV z kontaktami, odrzuca złe wiersze i zapisuje resztę.',
  code,
  bugs: [
    {
      lines: [25, 27],
      category: 'bezpieczeństwo',
      hint: 'Jak duży plik może wysłać klient?',
      description: 'ReadAll czyta całe body bez limitu do pamięci — wielki upload wyczerpie RAM (DoS). Ogranicz: r.Body = http.MaxBytesReader(w, r.Body, 10<<20).',
    },
    {
      lines: [35],
      category: 'nie działa',
      hint: 'Co, jeśli plik jest pusty?',
      description: 'Dla pustego CSV records[1:] powoduje panic: slice bounds out of range. Sprawdź len(records) == 0 i zwróć 400.',
    },
    {
      lines: [37],
      category: 'wydajność',
      hint: 'Ile alokacji robi += na stringu w pętli?',
      description: 'Konkatenacja stringów w pętli kopiuje cały raport przy każdym złym wierszu (O(n²)). Użyj strings.Builder.',
    },
  ],
} satisfies Task;
