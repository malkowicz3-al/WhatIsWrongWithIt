import code from './go-03.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-03',
  language: 'go',
  title: 'Monitor dostępności serwisów',
  summary: 'Checker równolegle odpytuje listę adresów i zwraca mapę ich statusów oraz czasów odpowiedzi.',
  code,
  bugs: [
    {
      lines: [20],
      category: 'nie działa',
      hint: 'Ile najdłużej może trwać jedno sprawdzenie?',
      description: 'http.Client bez Timeout czeka w nieskończoność na wiszący serwer, więc CheckAll może nigdy nie wrócić. Ustaw np. &http.Client{Timeout: 5 * time.Second}.',
    },
    {
      lines: [29],
      category: 'współbieżność',
      hint: 'Czy wg.Wait() na pewno poczeka na wszystkie goroutine?',
      description: 'wg.Add(1) wewnątrz goroutine może wykonać się po wg.Wait(), które wtedy wraca od razu z niepełnymi wynikami. Wywołaj wg.Add(1) przed go func().',
    },
    {
      lines: [35, 40],
      category: 'współbieżność',
      hint: 'Ile goroutine pisze do results jednocześnie?',
      description: 'Równoległy zapis do mapy bez synchronizacji to data race i fatal error: concurrent map writes. Chroń mapę sync.Mutex albo zbieraj wyniki przez kanał.',
    },
  ],
} satisfies Task;
