import code from './go-06.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-06',
  language: 'go',
  title: 'Rezerwacja pokoju',
  summary: 'Serwis zapisuje rezerwację, jeśli pokój nie jest zajęty w podanym terminie.',
  code,
  bugs: [
    {
      lines: [23],
      category: 'logika',
      hint: 'Czy rezerwacja na przyszły miesiąc koliduje z dzisiejszą?',
      description: 'Zły warunek nakładania się przedziałów: z || prawie każda para rezerwacji „koliduje”. Przedziały nachodzą na siebie, gdy oba warunki są prawdziwe: b.From.Before(e.To) && e.From.Before(b.To).',
    },
  ],
} satisfies Task;
