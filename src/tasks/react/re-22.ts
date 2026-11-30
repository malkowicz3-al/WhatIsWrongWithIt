import code from './re-22.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-22',
  language: 'react',
  title: 'Formularz kontaktowy',
  summary: 'Formularz wysyła wiadomość do działu obsługi; wiadomość musi mieć co najmniej 10 znaków.',
  code,
  bugs: [
    {
      lines: [13, 14, 15, 16, 17, 18, 19],
      category: 'SOLID',
      hint: 'Co komponent formularza wie o API?',
      description: 'SRP: komponent formularza zna szczegóły HTTP (adres, metodę, nagłówki, format body). Wydziel funkcję sendContactMessage({ email, message }) do modułu API — formularz obsługuje tylko pola i status, a wywołanie da się podmienić w testach.',
    },
    {
      lines: [12],
      category: 'logika',
      hint: 'Które wiadomości zostaną odrzucone jako za krótkie?',
      description: 'Logika: odwrócone porównanie — odrzucane są wiadomości dłuższe niż 10 znaków, a krótkie przechodzą. Powinno być message.trim().length < MIN_MESSAGE_LENGTH.',
    },
  ],
} satisfies Task;
