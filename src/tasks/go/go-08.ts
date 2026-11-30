import code from './go-08.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-08',
  language: 'go',
  title: 'Pula workerów zadań',
  summary: 'Run rozdziela zadania między kilka workerów przez kanał i zbiera ich wyniki.',
  code,
  bugs: [
    {
      lines: [23, 43],
      category: 'nie działa',
      hint: 'Kto powinien zamykać kanał jobs?',
      description: 'Worker (odbiorca) zamyka kanał — producent dostaje panic: send on closed channel, a close(jobs) w Run to podwójne zamknięcie (panic). Kanał zamyka tylko nadawca; worker powinien pominąć zadanie albo zgłosić błąd.',
    },
    {
      lines: [26],
      category: 'współbieżność',
      hint: 'Ile workerów dopisuje do tego samego slice naraz?',
      description: 'append do wspólnego slice z wielu goroutine bez synchronizacji to data race — wyniki giną lub się nadpisują. Użyj sync.Mutex albo kanału wyników.',
    },
  ],
} satisfies Task;
