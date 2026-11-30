import code from './kt-07.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-07',
  language: 'kotlin',
  title: 'Stany magazynowe',
  summary: 'Klasa trzyma stany magazynowe w mapie po SKU, pozwala rezerwować towar i przenosić go między magazynami.',
  code,
  bugs: [
    {
      lines: [1, 26],
      category: 'nie działa',
      hint: 'Co się dzieje z kluczem HashMap po zmianie warehouse?',
      description: 'Sku to data class z var użyta jako klucz HashMap; zmiana pola zmienia hashCode i wpis staje się nieosiągalny. Zrób pola val, a przy przeniesieniu usuń stary wpis i dodaj nowy z nowym Sku.',
    },
    {
      lines: [20],
      category: 'nie działa',
      hint: 'Gdzie trafia wynik copy()?',
      description: 'copy() tworzy nowy obiekt, który jest ignorowany, więc rezerwacja nic nie zmienia. Zapisz go: items[item.sku] = item.copy(reserved = ...).',
    },
    {
      lines: [15],
      category: 'logika',
      hint: 'Ile sztuk naprawdę można jeszcze sprzedać?',
      description: 'available ignoruje zarezerwowane sztuki. Powinno być quantity - reserved.',
    },
  ],
} satisfies Task;
