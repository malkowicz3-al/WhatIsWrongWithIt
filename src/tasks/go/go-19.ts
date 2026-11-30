import code from './go-19.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-19',
  language: 'go',
  title: 'Generowanie miniatur',
  summary: 'Thumbnailer wczytuje obraz z magazynu plików, zmniejsza go i zapisuje miniaturę.',
  code,
  bugs: [
    {
      lines: [9, 12, 13, 14],
      category: 'SOLID',
      hint: 'Których metod Storage używa Thumbnailer?',
      description: 'ISP: Thumbnailer potrzebuje tylko Read i Write, a zależy od całego Storage (Delete, List, Move). Zdefiniuj węższy interfejs, np. type FileReadWriter interface { Read(...); Write(...) }.',
    },
    {
      lines: [32],
      category: 'Clean Code',
      hint: 'Co, jeśli kodowanie JPEG się nie uda?',
      description: 'Zignorowany błąd (_ =): przy błędzie Encode zapisze się pusta lub ucięta miniatura. Sprawdź go: if err := jpeg.Encode(...); err != nil { return err }.',
    },
  ],
} satisfies Task;
