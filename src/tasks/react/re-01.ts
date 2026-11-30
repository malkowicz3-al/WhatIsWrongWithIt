import code from './re-01.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-01',
  language: 'react',
  title: 'Katalog produktów',
  summary: 'Komponent wyświetla katalog kilkuset produktów z wyszukiwarką, sortowaniem po cenie, zaznaczaniem produktu i statusem dostępności.',
  code,
  bugs: [
    {
      lines: [14, 15, 16],
      category: 'wydajność',
      hint: 'Co dzieje się z całą listą po kliknięciu produktu?',
      description: 'Wydajność: filtrowanie i sortowanie kilkuset produktów wykonuje się przy każdym renderze, także po samym zaznaczeniu produktu. Opakuj w useMemo(() => ..., [products, query]).',
    },
    {
      lines: [25],
      category: 'Clean Code',
      hint: 'Jak szybko da się odczytać ten warunek?',
      description: 'Clean Code: zagnieżdżone ternary z magicznymi progami wpisane w JSX. Wydziel funkcję stockLabel(stock) z wczesnymi return i nazwanymi stałymi (np. LAST_ITEMS = 5, LOW_STOCK = 20).',
    },
    {
      lines: [23],
      category: 'semantyka',
      hint: 'Czy ten sam produkt ma ten sam key w kolejnych renderach?',
      description: 'Losowy key: Math.random() daje nowy key przy każdym renderze, więc React uznaje każdy wiersz za nowy — odmontowuje i tworzy na nowo cały DOM listy (np. kliknięty przycisk traci fokus, a każde wpisanie znaku przebudowuje wszystkie wiersze). Key ma być stabilny i unikalny: key={p.id}.',
    },
  ],
} satisfies Task;
