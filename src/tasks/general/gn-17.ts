import code from './gn-17.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-17',
  language: 'general',
  title: 'Podsumowanie zamówień klienta',
  summary: 'Funkcje przygotowują listę podsumowań zamówień klienta (bez anulowanych i pustych) oraz anonimową kopię zamówienia do publicznego zgłoszenia w helpdesku.',
  code,
  bugs: [
    {
      lines: [4, 5, 6],
      category: 'Clean Code',
      hint: 'Ile poziomów wcięcia ma właściwa logika?',
      description: 'Głębokie zagnieżdżenie: trzy zagnieżdżone if utrudniają czytanie. Użyj klauzul ochronnych (if ...: continue) albo jednego warunku / funkcji is_billable(order).',
    },
    {
      lines: [7],
      category: 'wydajność',
      hint: 'Czy klient zmienia się między zamówieniami?',
      description: 'Zapytanie w pętli: ten sam klient jest pobierany z bazy dla każdego zamówienia (N+1 zapytań). Pobierz klienta raz przed pętlą.',
    },
    {
      lines: [17, 18, 19],
      category: 'semantyka',
      hint: 'Czyj e-mail zostaje ukryty?',
      description: 'Płytka kopia: copy(order) kopiuje tylko zamówienie, a result.customer to ten sam obiekt co w oryginale — anonimizacja nadpisuje e-mail i telefon prawdziwego klienta. Skopiuj też klienta (głęboka kopia) albo zbuduj nowy obiekt tylko z bezpiecznymi polami.',
    },
  ],
} satisfies Task;
