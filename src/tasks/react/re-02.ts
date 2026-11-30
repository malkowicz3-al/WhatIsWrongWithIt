import code from './re-02.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-02',
  language: 'react',
  title: 'Edycja profilu',
  summary: 'Formularz pobiera profil użytkownika, pozwala edytować imię, e-mail i telefon oraz zapisuje zmiany.',
  code,
  bugs: [
    {
      lines: [15, 17],
      category: 'wydajność',
      hint: 'Ile danych trzeba pobrać, żeby pokazać jednego użytkownika?',
      description: 'Wydajność: pobierana jest lista wszystkich użytkowników, żeby znaleźć jednego (a gdy go brak, formularz zostaje na „Loading”). Pobierz fetch(`/api/users/${userId}`) i obsłuż 404.',
    },
    {
      lines: [21, 22, 23],
      category: 'DRY',
      hint: 'Czym różnią się trzy handlery?',
      description: 'DRY: trzy handlery różnią się tylko nazwą pola. Wystarczy jeden z atrybutem name na inpucie: setUser(u => u && { ...u, [e.target.name]: e.target.value }).',
    },
    {
      lines: [19],
      category: 'semantyka',
      hint: 'Co się stanie, gdy rodzic przekaże inne userId?',
      description: 'Brakująca zależność efektu: efekt używa userId, ale ma pustą tablicę zależności, więc uruchamia się tylko przy montowaniu — po zmianie userId formularz dalej pokazuje (i zapisuje) poprzedniego użytkownika. Dodaj userId do zależności: }, [userId]).',
    },
  ],
} satisfies Task;
