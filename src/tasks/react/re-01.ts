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
  ],
} satisfies Task;
