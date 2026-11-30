import code from './go-20.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-20',
  language: 'go',
  title: 'Opłacenie zamówienia',
  summary: 'PaymentService obciąża kartę kwotą zamówienia i oznacza je jako opłacone.',
  code,
  bugs: [
    {
      lines: [14],
      category: 'SOLID',
      hint: 'Skąd serwis bierze bramkę płatności?',
      description: 'DIP: serwis sam tworzy konkretną bramkę Stripe i czyta klucz z env przy każdej płatności — nie da się podmienić ani przetestować. Wstrzyknij interfejs Gateway { Charge(Card, int64) error } jako pole PaymentService.',
    },
    {
      lines: [9, 12, 16, 19, 21],
      category: 'Clean Code',
      hint: 'Jak wywołujący odróżni wynik i pozna przyczynę?',
      description: 'Stringi-kody zamiast error: przyczyna błędu ginie (każdy błąd Get to "order_not_found"), a wywołujący porównuje literały. Zwracaj error (np. ErrPaymentFailed opakowujący przyczynę przez %w).',
    },
  ],
} satisfies Task;
