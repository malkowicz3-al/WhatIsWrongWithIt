import code from './gn-01.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-01',
  language: 'general',
  title: 'Konto bankowe',
  summary: 'Konto bankowe obsługuje wpłaty i wypłaty (kwoty w groszach), udostępnia saldo i historię operacji.',
  code,
  bugs: [
    {
      lines: [13],
      category: 'logika',
      hint: 'Kiedy dokładnie wypłata jest odrzucana?',
      description: 'Odwrócone porównanie: wypłata jest odrzucana, gdy kwota jest MNIEJSZA od salda, a przepuszczana, gdy przekracza saldo (saldo idzie na minus). Powinno być: if amount > self._balance: raise.',
    },
    {
      lines: [22],
      category: 'semantyka',
      hint: 'Co może zrobić wywołujący z tym, co dostał?',
      description: 'Enkapsulacja: history() zwraca wewnętrzną listę — wywołujący może dopisać lub usunąć wpisy i historia przestaje zgadzać się z saldem. Zwracaj kopię albo niemodyfikowalny widok.',
    },
    {
      lines: [25, 26],
      category: 'semantyka',
      hint: 'Które reguły konta omija ta metoda?',
      description: 'Enkapsulacja: set_balance ustawia saldo z pominięciem walidacji i historii (można ustawić wartość ujemną, zmiana nie zostaje w historii). Korekty rób jako osobną operację (np. correction(amount, reason)) z walidacją i wpisem do historii.',
    },
  ],
} satisfies Task;
