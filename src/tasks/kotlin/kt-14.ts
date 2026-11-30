import code from './kt-14.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-14',
  language: 'kotlin',
  title: 'Przechowywanie plików',
  summary: 'Kontroler Spring pozwala pobierać, wysyłać i usuwać pliki w katalogu na serwerze.',
  code,
  bugs: [
    {
      lines: [10, 20, 30],
      category: 'bezpieczeństwo',
      hint: 'Kto decyduje, który plik zostanie odczytany, zapisany albo usunięty?',
      description: 'Path traversal we wszystkich trzech miejscach: nazwa od klienta (parametr name w download i delete, np. ?name=../../app/config.yml, oraz originalFilename w upload) trafia do File(root, ...) i może wyjść poza root — odczyt, nadpisanie albo usunięcie dowolnego pliku. Przy uploadzie generuj własną nazwę, a wszędzie porównuj ścieżki, nie stringi: val base = Path.of(root).toRealPath(); val p = base.resolve(name).normalize(); require(p.startsWith(base)). Samo canonicalPath.startsWith(root) przepuści np. /data/files-secret dla root /data/files.',
    },
    {
      lines: [21, 22, 23],
      category: 'nie działa',
      hint: 'Kto zamyka te strumienie?',
      description: 'Strumienie nie są zamykane (wyciek deskryptorów, plik może nie zostać zapisany do końca). Użyj file.inputStream.use { i -> FileOutputStream(target).use { i.copyTo(it) } } albo file.transferTo(target).',
    },
    {
      lines: [14],
      category: 'wydajność',
      hint: 'Co się stanie przy pobieraniu pliku 2 GB?',
      description: 'readBytes wczytuje cały plik do pamięci. Zwróć strumieniowo FileSystemResource / InputStreamResource.',
    },
  ],
} satisfies Task;
