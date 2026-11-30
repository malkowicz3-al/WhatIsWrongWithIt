import code from './re-04.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-04',
  language: 'react',
  title: 'Koszyk',
  summary: 'Koszyk pokazuje produkty, pozwala zmienić ilość lub usunąć pozycję i wylicza kwotę do zapłaty z VAT i kosztem dostawy.',
  code,
  bugs: [
    {
      lines: [34],
      category: 'Clean Code',
      hint: 'Co oznaczają 1.23, 200 i 15?',
      description: 'Clean Code: reguły biznesowe (VAT, próg darmowej dostawy, koszt dostawy) jako magiczne liczby w JSX. Wynieś do stałych VAT_RATE, FREE_SHIPPING_FROM, SHIPPING_COST i funkcji amountToPay(net) poza komponentem.',
    },
    {
      lines: [18],
      category: 'logika',
      hint: 'Co zostaje w koszyku po kliknięciu „Remove”?',
      description: 'Logika: odwrócony warunek — filter zostawia tylko usuwany produkt, a wyrzuca wszystkie pozostałe. Powinno być i.id !== id.',
    },
    {
      lines: [29],
      category: 'semantyka',
      hint: 'Czy da się wpisać nową ilość?',
      description: 'Kontrolowany input bez onChange: value={i.qty} bez onChange robi z pola pole tylko do odczytu — React przy każdym naciśnięciu klawisza przywraca starą wartość, więc onBlur nigdy nie dostanie nowej ilości. Albo onChange={e => setQty(i.id, Number(e.target.value))}, albo niekontrolowane pole z defaultValue i zapisem w onBlur.',
    },
  ],
} satisfies Task;
