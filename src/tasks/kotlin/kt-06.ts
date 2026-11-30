import code from './kt-06.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-06',
  language: 'kotlin',
  title: 'Wysyłka powiadomień',
  summary: 'Dyspozytor wysyła powiadomienie kanałem wskazanym w powiadomieniu: e-mailem, SMS-em albo pushem.',
  code,
  bugs: [
    {
      lines: [1, 8, 9, 10, 14, 15, 16, 17, 18],
      category: 'SOLID',
      hint: 'Co trzeba zmienić, żeby dodać kanał Slack?',
      description: 'OCP: każdy nowy kanał to nowa gałąź when, nowa zależność w konstruktorze i edycja dyspozytora, a kanał jest stringiem. Wprowadź interfejs NotificationChannel { fun send(n: Notification) } z implementacjami i wstrzyknij Map<ChannelType, NotificationChannel> (ChannelType jako enum).',
    },
  ],
} satisfies Task;
