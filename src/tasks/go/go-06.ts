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
      lines: [29],
      category: 'logika',
      hint: 'Czy rezerwacja na przyszły miesiąc koliduje z dzisiejszą?',
      description: 'Zły warunek nakładania się przedziałów: z || prawie każda para rezerwacji „koliduje”. Przedziały nachodzą na siebie, gdy oba warunki są prawdziwe: b.From.Before(e.To) && e.From.Before(b.To).',
    },
    {
      lines: [21, 22],
      category: 'semantyka',
      hint: 'Który mutex jest blokowany?',
      description: 'Receiver przez wartość kopiuje mutex: każde wywołanie Book blokuje własną kopię s.mu, więc dwie równoległe rezerwacje tego samego pokoju przejdą. Użyj receivera wskaźnikowego func (s *Service) Book (go vet: copylocks).',
    },
  ],
} satisfies Task;
