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
      description: 'DIP: serwis sam tworzy konkretną bramkę Stripe i czyta klucz z env przy każdej płatności — nie da się podmienić ani przetestować. Wstrzyknij interfejs Gateway { Charge(Card, int64, string) error } (ostatni argument to klucz idempotencji) jako pole PaymentService.',
    },
    {
      lines: [9, 12, 17, 19, 22, 24],
      category: 'Clean Code',
      hint: 'Jak wywołujący odróżni wynik i pozna przyczynę?',
      description: 'Stringi-kody zamiast error: przyczyna błędu ginie (każdy błąd Get to "order_not_found"), a wywołujący porównuje literały. Zwracaj error (np. ErrPaymentFailed opakowujący przyczynę przez %w).',
    },
    {
      lines: [16],
      category: 'semantyka',
      hint: 'Jak rozpoznawana jest odrzucona karta?',
      description: 'Porównanie błędu po tekście: err.Error() == "card declined" przestanie działać, gdy bramka zmieni komunikat lub opakuje błąd. Bramka powinna udostępniać błąd-wartość (ErrCardDeclined), a tu sprawdzaj errors.Is(err, ErrCardDeclined).',
    },
  ],
} satisfies Task;
