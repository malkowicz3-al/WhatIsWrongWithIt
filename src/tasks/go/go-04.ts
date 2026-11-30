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
      lines: [10, 11, 12, 22, 23, 25, 27],
      category: 'SOLID',
      hint: 'Co trzeba zmienić, żeby dodać kanał „push”?',
      description: 'OCP: każdy nowy kanał wymaga nowego pola w Notifier i nowego case w switch. Zdefiniuj interfejs Sender { Send(to, msg string) error } i trzymaj map[string]Sender — nowy kanał to nowa implementacja i wpis w mapie.',
    },
    {
      lines: [29, 30],
      category: 'logika',
      hint: 'Co się stanie przy literówce w nazwie kanału?',
      description: 'Nieznany kanał zwraca nil — wywołujący myśli, że powiadomienie wysłano, a nic nie poszło. Zwróć błąd: fmt.Errorf("unknown channel %q", note.Channel).',
    },
    {
      lines: [17, 21],
      category: 'semantyka',
      hint: 'Czym jest pole sent po wywołaniu NewNotifier?',
      description: 'Zapis do nil mapy: konstruktor nie inicjalizuje sent, więc n.sent[note.Channel]++ powoduje panic przy pierwszym Send. Utwórz mapę w konstruktorze: sent: make(map[string]int).',
    },
  ],
} satisfies Task;
