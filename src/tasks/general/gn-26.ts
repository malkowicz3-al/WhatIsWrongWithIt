import code from './gn-26.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-26',
  language: 'general',
  title: 'Pomieszczenia na planie',
  summary: 'Plan mieszkania opisuje pomieszczenia jako prostokąty i kwadraty o zmiennych wymiarach, liczy ich powierzchnię i podpisuje je na planie.',
  code,
  bugs: [
    {
      lines: [15, 16, 18, 20, 21],
      category: 'semantyka',
      hint: 'Ile wyniesie area() po set_width(5) i set_height(4)?',
      description: 'Naruszenie LSP: Square zmienia kontrakt Rectangle — set_width zmienia też wysokość, więc kod oczekujący prostokąta (ustaw 5 × 4, oczekuj 20) dostaje 16. Kwadrat nie powinien dziedziczyć po modyfikowalnym prostokącie: wspólny interfejs Shape z area() albo niemutowalne figury.',
    },
    {
      lines: [25, 27],
      category: 'SOLID',
      hint: 'Co trzeba zmienić po dodaniu nowej figury?',
      description: 'OCP: label sprawdza typ figury w łańcuchu if/elif — każda nowa figura wymaga edycji tej funkcji (a kolejność gałęzi ma znaczenie, bo Square jest też Rectangle). Dodaj figurom metodę name() i wywołuj ją polimorficznie.',
    },
  ],
} satisfies Task;
