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
      lines: [9],
      category: 'Clean Code',
      hint: 'Ile stringów trzeba podać w dobrej kolejności?',
      description: 'Długa lista parametrów: pięć stringów pod rząd łatwo pomylić przy wywołaniu. Przyjmij gotową strukturę: Register(eventID int, a Attendee).',
    },
    {
      lines: [10, 11, 12],
      category: 'KISS',
      hint: 'Czy te warunki muszą być zagnieżdżone?',
      description: 'KISS: trzy zagnieżdżone if-y zamiast jednego warunku ochronnego. Napisz if email == "" || firstName == "" || lastName == "" { return ErrInvalidRegistration }, a potem zapis bez wcięć.',
    },
  ],
} satisfies Task;
