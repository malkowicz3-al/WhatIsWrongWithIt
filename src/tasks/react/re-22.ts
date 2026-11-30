import code from './re-22.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-22',
  language: 'react',
  title: 'Formularz kontaktowy',
  summary: 'Formularz wysyła wiadomość do działu obsługi; wiadomość musi mieć co najmniej 10 znaków. Na czas wysyłania przycisk „Send” jest nieaktywny, żeby nie wysłać wiadomości dwa razy.',
  code,
  bugs: [
    {
      lines: [15, 16, 17, 18, 19, 20, 21],
      category: 'SOLID',
      hint: 'Co komponent formularza wie o API?',
      description: 'SRP: komponent formularza zna szczegóły HTTP (adres, metodę, nagłówki, format body). Wydziel funkcję sendContactMessage({ email, message }) do modułu API — formularz obsługuje tylko pola i status, a wywołanie da się podmienić w testach.',
    },
    {
      lines: [13],
      category: 'logika',
      hint: 'Które wiadomości zostaną odrzucone jako za krótkie?',
      description: 'Logika: odwrócone porównanie — odrzucane są wiadomości dłuższe niż 10 znaków, a krótkie przechodzą. Powinno być message.trim().length < MIN_MESSAGE_LENGTH.',
    },
    {
      lines: [9, 14, 36],
      category: 'semantyka',
      hint: 'Co wywoła render po ustawieniu sending.current = true?',
      description: 'useRef jako stan widoku: zmiana ref nie powoduje renderu, więc w trakcie wysyłania przycisk nadal jest aktywny (disabled przelicza się dopiero po odpowiedzi, gdy sending jest już false) i można wysłać wiadomość kilka razy. Stan wpływający na UI trzymaj w useState — np. dodaj status \'sending\' i disabled={status === \'sending\'}.',
    },
  ],
} satisfies Task;
