import code from './go-28.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-28',
  language: 'go',
  title: 'Zapis na wydarzenie',
  summary: 'Registrations zapisuje uczestnika na wydarzenie, jeśli podał wymagane dane.',
  code,
  bugs: [
    {
      lines: [16],
      category: 'Clean Code',
      hint: 'Ile stringów trzeba podać w dobrej kolejności?',
      description: 'Długa lista parametrów: pięć stringów pod rząd łatwo pomylić przy wywołaniu. Przyjmij gotową strukturę: Register(eventID int, a Attendee).',
    },
    {
      lines: [17, 18, 19],
      category: 'KISS',
      hint: 'Czy te warunki muszą być zagnieżdżone?',
      description: 'KISS: trzy zagnieżdżone if-y zamiast jednego warunku ochronnego. Napisz if email == "" || firstName == "" || lastName == "" { return ErrInvalidRegistration }, a potem zapis bez wcięć.',
    },
    {
      lines: [11],
      category: 'semantyka',
      hint: 'Co Registrations musi wiedzieć o bazie danych?',
      description: 'Przeciekająca abstrakcja: interfejs repozytorium zwraca sql.Result, więc logika domenowa zależy od database/sql i nie da się podstawić innego magazynu bez udawania SQL. Interfejs powinien mówić językiem domeny: Save(a Attendee) error.',
    },
  ],
} satisfies Task;
