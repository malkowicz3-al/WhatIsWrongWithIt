import code from './re-12.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-12',
  language: 'react',
  title: 'Komentarze',
  summary: 'Komponent wyświetla komentarze i pozwala dodać nowy, z limitem długości i licznikiem pozostałych znaków.',
  code,
  bugs: [
    {
      lines: [14, 15],
      category: 'semantyka',
      hint: 'Czy po dodaniu komentarza lista się odświeży?',
      description: 'Mutacja stanu: push mutuje tablicę ze stanu (i przy okazji props initial), a setComments dostaje tę samą referencję, więc React nie renderuje nowego komentarza. Utwórz nową tablicę: setComments(prev => [...prev, { id: Date.now(), text }]).',
    },
    {
      lines: [25, 26],
      category: 'Clean Code',
      hint: 'Skąd się bierze 280 i co trzeba zmienić, gdy limit wzrośnie?',
      description: 'Clean Code: magiczna liczba 280 powtórzona w dwóch miejscach — łatwo zmienić tylko jedno. Wynieś do stałej MAX_COMMENT_LENGTH.',
    },
    {
      lines: [22],
      category: 'semantyka',
      hint: 'Co, jeśli dwie osoby napiszą „+1”?',
      description: 'Nieunikalny key: treść komentarza nie jest unikalna — dwa takie same komentarze dostają ten sam key, React zgłasza duplikat i może pominąć albo pomieszać wiersze przy aktualizacji. Komentarz ma własne id — użyj key={c.id}.',
    },
  ],
} satisfies Task;
