import code from './re-02.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-02',
  language: 'react',
  title: 'Formularz rejestracji',
  summary: 'Formularz zbiera e-mail i hasło, sprawdza długość hasła i wysyła dane rejestracji do API.',
  code,
  bugs: [
    {
      lines: [28],
      category: 'nie działa',
      hint: 'Spróbuj wpisać coś w pole e-mail.',
      description: 'Kontrolowany input z value, ale bez onChange — pole jest tylko do odczytu, e-mail zawsze pusty. Dodaj onChange={e => setEmail(e.target.value)}.',
    },
    {
      lines: [10],
      category: 'logika',
      hint: 'Czy hasło dokładnie 8-znakowe przejdzie walidację?',
      description: 'Warunek <= 8 odrzuca hasło 8-znakowe, choć komunikat mówi „co najmniej 8”. Powinno być password.length < 8.',
    },
    {
      lines: [15, 20],
      category: 'nie działa',
      hint: 'Co się stanie, gdy serwer zwróci 409 albo sieć padnie?',
      description: 'Brak sprawdzenia res.ok i try/catch: przy błędzie HTTP onRegistered dostaje undefined, a błąd sieci to nieobsłużony wyjątek bez komunikatu. Sprawdź res.ok, złap wyjątek i ustaw setError.',
    },
  ],
} satisfies Task;
