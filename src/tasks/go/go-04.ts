import code from './go-04.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-04',
  language: 'go',
  title: 'Wysyłka powiadomień',
  summary: 'Notifier wysyła powiadomienie kanałem wskazanym w polu Channel.',
  code,
  bugs: [
    {
      lines: [10, 11, 12, 16, 17, 19, 21],
      category: 'SOLID',
      hint: 'Co trzeba zmienić, żeby dodać kanał „push”?',
      description: 'OCP: każdy nowy kanał wymaga nowego pola w Notifier i nowego case w switch. Zdefiniuj interfejs Sender { Send(to, msg string) error } i trzymaj map[string]Sender — nowy kanał to nowa implementacja i wpis w mapie.',
    },
    {
      lines: [23, 24],
      category: 'logika',
      hint: 'Co się stanie przy literówce w nazwie kanału?',
      description: 'Nieznany kanał zwraca nil — wywołujący myśli, że powiadomienie wysłano, a nic nie poszło. Zwróć błąd: fmt.Errorf("unknown channel %q", note.Channel).',
    },
  ],
} satisfies Task;
