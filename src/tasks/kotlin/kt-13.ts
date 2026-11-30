import code from './kt-13.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-13',
  language: 'kotlin',
  title: 'Wysyłka newslettera',
  summary: 'Serwis wysyła wydanie newslettera e-mailem do subskrybentów, pomija wypisane adresy i zwraca liczbę wysłanych wiadomości.',
  code,
  bugs: [
    {
      lines: [13, 15],
      category: 'wydajność',
      hint: 'Ile porównań wykona contains dla 100 000 subskrybentów i 50 000 wypisanych?',
      description: 'Wydajność: contains na liście w pętli to O(n·m). Przekaż Set<String> (albo zrób unsubscribed.toSet() raz przed filtrem) — sprawdzenie staje się O(1).',
    },
    {
      lines: [17],
      category: 'logika',
      hint: 'Czy zwracana liczba to liczba wysłanych maili?',
      description: 'Logika: zła zmienna — zwracana jest liczba wszystkich subskrybentów, a nie tych, do których faktycznie poszedł mail. Powinno być recipients.size.',
    },
    {
      lines: [3, 7],
      category: 'semantyka',
      hint: 'Czy newsletter JEST klientem SMTP?',
      description: 'Dziedziczenie zamiast kompozycji: NewsletterService dziedziczy po SmtpMailer tylko po to, by wołać send — relacja „jest” nie zachodzi, serwis wystawia publicznie send, a wysyłki nie da się podmienić (np. w testach). Wstrzyknij interfejs MailSender przez konstruktor.',
    },
  ],
} satisfies Task;
