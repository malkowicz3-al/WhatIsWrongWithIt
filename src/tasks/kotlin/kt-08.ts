import code from './kt-08.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-08',
  language: 'kotlin',
  title: 'Koszt wysyłki',
  summary: 'Kalkulator liczy koszt wysyłki paczki z wagi rzeczywistej lub gabarytowej i kraju; od określonej kwoty zamówienia wysyłka jest darmowa.',
  code,
  bugs: [
    {
      lines: [5, 6, 7, 8, 9, 10, 11],
      category: 'Clean Code',
      hint: 'Jak wygląda wywołanie tej metody i czy łatwo pomylić kolejność argumentów?',
      description: 'Długa lista parametrów: sześć argumentów, w tym trzy Inty wymiarów, które łatwo zamienić miejscami. Zgrupuj je w obiekty, np. Parcel(weightKg, Dimensions(length, width, height)) i przekazuj cost(parcel, country, orderTotal).',
    },
    {
      lines: [13],
      category: 'logika',
      hint: 'Kto dostaje darmową wysyłkę?',
      description: 'Logika: odwrócone porównanie — darmową wysyłkę dostają zamówienia PONIŻEJ progu. Powinno być orderTotal >= FREE_SHIPPING_FROM.',
    },
    {
      lines: [16],
      category: 'semantyka',
      hint: 'Co porównuje ===?',
      description: 'Porównanie referencji: === sprawdza, czy to ten sam obiekt w pamięci, a nie czy napisy są równe — kraj z żądania to zwykle inna instancja niż stała, więc nawet "PL" dostaje stawkę zagraniczną. Do porównania wartości użyj ==.',
    },
  ],
} satisfies Task;
