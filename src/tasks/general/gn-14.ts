import code from './gn-14.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-14',
  language: 'general',
  title: 'Rozliczenie płatności',
  summary: 'Na koniec dnia system nalicza prowizję od każdej płatności zależnie od metody (karta, PayPal, przelew) i zwraca łączną kwotę netto w groszach.',
  code,
  bugs: [
    {
      lines: [6, 8, 10],
      category: 'SOLID',
      hint: 'Co trzeba zmienić po dodaniu BLIK-a?',
      description: 'OCP: każda nowa metoda płatności to kolejna gałąź if/elif w fee_cents. Przenieś regułę prowizji do metody płatności (np. interfejs FeePolicy / mapa metoda → polityka prowizji).',
    },
    {
      lines: [17],
      category: 'semantyka',
      hint: 'Co stanie się z płatnościami po dwukrotnym rozliczeniu?',
      description: 'Mutowanie argumentu: settle_day nadpisuje amount_cents w obiektach płatności wywołującego — kwota brutto ginie, a ponowne rozliczenie pobiera prowizję drugi raz. Licz netto w zmiennej lokalnej: net = payment.amount_cents - fee_cents(payment).',
    },
  ],
} satisfies Task;
