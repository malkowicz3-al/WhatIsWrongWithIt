import code from './go-15.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-15',
  language: 'go',
  title: 'Webhook płatności',
  summary: 'Handler przyjmuje webhook od operatora płatności, aktualizuje status zamówienia i zapisuje zdarzenie w transakcji.',
  code,
  bugs: [
    {
      lines: [20],
      category: 'bezpieczeństwo',
      hint: 'Co, jeśli zmienna WEBHOOK_TOKEN nie jest ustawiona?',
      description: 'Pusty token w env przepuszcza żądania bez nagłówka, a != nie jest porównaniem w stałym czasie (timing attack). Odrzuć pusty sekret i użyj subtle.ConstantTimeCompare (lepiej: podpis HMAC).',
    },
    {
      lines: [38],
      category: 'nie działa',
      hint: 'Co dzieje się z transakcją po błędzie UPDATE?',
      description: 'Brak Rollback po pierwszym błędzie — transakcja i połączenie zostają otwarte do końca kontekstu. Dodaj defer tx.Rollback() zaraz po BeginTx.',
    },
    {
      lines: [46],
      category: 'logika',
      hint: 'Czy Commit może się nie udać?',
      description: 'Błąd Commit jest ignorowany, więc operator dostaje 200, choć zmiany nie zostały zapisane i webhook nie zostanie ponowiony. Sprawdź err i zwróć 500.',
    },
  ],
} satisfies Task;
