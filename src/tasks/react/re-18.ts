import code from './re-18.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-18',
  language: 'react',
  title: 'Pasek boczny bloga',
  summary: 'Pasek boczny pobiera popularne wpisy i listę tagów, a potem je wyświetla.',
  code,
  bugs: [
    {
      lines: [11, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 23],
      category: 'DRY',
      hint: 'Czym różnią się oba efekty?',
      description: 'DRY: dwa skopiowane efekty różnią się tylko adresem i setterem. Wydziel hook useFetch<T>(url) zwracający { data, error } i wywołaj go dwa razy.',
    },
    {
      lines: [32],
      category: 'semantyka',
      hint: 'Co zwraca join() dla tablicy obiektów?',
      description: 'join() na obiektach: tags to tablica obiektów { id, name }, a join wywołuje na każdym toString(), więc zamiast nazw wyświetli się „[object Object], [object Object]”. Wybierz pole przed złączeniem: tags.map(t => t.name).join(\', \').',
    },
  ],
} satisfies Task;
