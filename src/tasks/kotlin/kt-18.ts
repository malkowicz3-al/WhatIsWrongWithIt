import code from './kt-18.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-18',
  language: 'kotlin',
  title: 'Uzupełnianie magazynu',
  summary: 'Serwis zamawia u dostawcy brakujące sztuki produktów z danej kategorii, których stan spadł poniżej minimum; produkty wycofane z oferty są pomijane.',
  code,
  bugs: [
    {
      lines: [18, 19],
      category: 'wydajność',
      hint: 'Ile produktów trzeba wczytać, żeby obsłużyć jedną kategorię?',
      description: 'Wydajność: findAll() ładuje cały katalog, a potem filtruje w pamięci. Repozytorium ma findByCategory — użyj products.findByCategory(category).',
    },
    {
      lines: [15],
      category: 'SOLID',
      hint: 'Jak przetestować restock bez wysyłania zamówień do prawdziwego dostawcy?',
      description: 'DIP: serwis sam tworzy HttpSupplierClient z wpisanym adresem, zamiast zależeć od abstrakcji. Wstrzyknij SupplierClient przez konstruktor.',
    },
    {
      lines: [22],
      category: 'semantyka',
      hint: 'Skąd wraca return w lambdzie forEach?',
      description: 'return w forEach: forEach jest inline, więc return wychodzi z całej funkcji restock — pierwszy wycofany produkt przerywa zamawianie wszystkich kolejnych. Użyj return@forEach albo odfiltruj wcześniej: .filter { !it.discontinued }.',
    },
  ],
} satisfies Task;
