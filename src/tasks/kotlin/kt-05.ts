import code from './kt-05.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-05',
  language: 'kotlin',
  title: 'Rejestracja konta',
  summary: 'Serwis rejestruje użytkownika: sprawdza e-mail i hasło, zapisuje konto i wysyła wiadomość powitalną.',
  code,
  bugs: [
    {
      lines: [19, 20, 21, 24, 25],
      category: 'SOLID',
      hint: 'Ile powodów do zmiany ma metoda register?',
      description: 'SRP: register jednocześnie waliduje dane, zapisuje użytkownika i składa treść HTML maila powitalnego. Wydziel walidację (np. RegistrationValidator) i powiadomienie (np. WelcomeNotifier z szablonem), a register niech tylko je koordynuje.',
    },
  ],
} satisfies Task;
