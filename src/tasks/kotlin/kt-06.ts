import code from './kt-06.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-06',
  language: 'kotlin',
  title: 'Wysyłka powiadomień',
  summary: 'Dyspozytor wysyła powiadomienia — pojedynczo albo całą paczką — kanałem wskazanym w powiadomieniu: e-mailem, SMS-em albo pushem.',
  code,
  bugs: [
    {
      lines: [1, 8, 9, 10, 14, 15, 16, 17, 18],
      category: 'SOLID',
      hint: 'Co trzeba zmienić, żeby dodać kanał Slack?',
      description: 'OCP: każdy nowy kanał to nowa gałąź when, nowa zależność w konstruktorze i edycja dyspozytora, a kanał jest stringiem. Wprowadź interfejs NotificationChannel { fun send(n: Notification) } z implementacjami i wstrzyknij Map<ChannelType, NotificationChannel> (ChannelType jako enum).',
    },
    {
      lines: [23],
      category: 'semantyka',
      hint: 'Kiedy sekwencja faktycznie wykonuje map?',
      description: 'Leniwa sekwencja bez operacji końcowej: asSequence().map tylko opisuje obliczenie — bez operacji terminalnej (toList, forEach, count) lambda nigdy się nie wykona i nic nie zostanie wysłane. map służy do transformacji, nie do efektów ubocznych — użyj batch.forEach { dispatch(it) }.',
    },
  ],
} satisfies Task;
