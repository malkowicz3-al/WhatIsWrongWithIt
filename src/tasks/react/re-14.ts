import code from './re-14.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-14',
  language: 'react',
  title: 'Strona logowania',
  summary: 'Formularz logowania wysyła dane do API, zapisuje token i przekierowuje na adres z parametru next.',
  code,
  bugs: [
    {
      lines: [22],
      category: 'bezpieczeństwo',
      hint: 'Co trafia do konsoli przeglądarki?',
      description: 'Logowanie hasła i tokena — trafiają do konsoli, narzędzi monitoringu i nagrań sesji. Usuń ten log.',
    },
    {
      lines: [23, 24],
      category: 'bezpieczeństwo',
      hint: 'Co, jeśli ktoś wyśle link z ?next=https://evil.example albo javascript:...?',
      description: 'Open redirect (i XSS przez javascript:) — adres z URL używany bez walidacji. Dopuszczaj tylko ścieżki względne, np. next.startsWith("/") && !next.startsWith("//").',
    },
  ],
} satisfies Task;
