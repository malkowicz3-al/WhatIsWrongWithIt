import code from './kt-05.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-05',
  language: 'kotlin',
  title: 'Rejestracja konta',
  summary: 'Serwis rejestruje użytkownika: normalizuje e-mail (bez spacji, małymi literami), sprawdza e-mail i hasło, zapisuje konto i wysyła wiadomość powitalną.',
  code,
  bugs: [
    {
      lines: [20, 21, 22, 25, 26],
      category: 'SOLID',
      hint: 'Ile powodów do zmiany ma metoda register?',
      description: 'SRP: register jednocześnie waliduje dane, zapisuje użytkownika i składa treść HTML maila powitalnego. Wydziel walidację (np. RegistrationValidator) i powiadomienie (np. WelcomeNotifier z szablonem), a register niech tylko je koordynuje.',
    },
    {
      lines: [19],
      category: 'semantyka',
      hint: 'Co zwraca apply?',
      description: 'apply zamiast let: apply zwraca obiekt, na którym je wywołano, a wynik trim().lowercase() w lambdzie jest wyrzucany (String jest niemutowalny) — normalizedEmail to wciąż surowy email. Użyj email.trim().lowercase() (albo let).',
    },
  ],
} satisfies Task;
