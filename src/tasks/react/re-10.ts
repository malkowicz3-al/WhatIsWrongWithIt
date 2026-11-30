import code from './re-10.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-10',
  language: 'react',
  title: 'Sekcja komentarzy',
  summary: 'Komponent wyświetla komentarze pod wpisem i pozwala dodać nowy przez formularz.',
  code,
  bugs: [
    {
      lines: [34],
      category: 'bezpieczeństwo',
      hint: 'Co, jeśli ktoś wpisze w komentarzu <img src=x onerror=...>?',
      description: 'Treść komentarza od użytkownika wstawiana jako HTML — stored XSS. Renderuj jako tekst ({c.body}) albo sanityzuj (np. DOMPurify).',
    },
    {
      lines: [23],
      category: 'logika',
      hint: 'Jaki tekst zostanie wysłany?',
      description: 'useCallback bez text w zależnościach trzyma text z pierwszego renderu (pusty string). Dodaj text do zależności albo zrezygnuj z useCallback.',
    },
    {
      lines: [25, 26],
      category: 'nie działa',
      hint: 'Co przeglądarka robi domyślnie po wysłaniu formularza?',
      description: 'Brak event.preventDefault() — strona przeładowuje się, zanim komentarz zostanie dodany. Dodaj event.preventDefault() na początku handleSubmit.',
    },
  ],
} satisfies Task;
