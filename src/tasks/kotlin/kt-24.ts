import code from './kt-24.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-24',
  language: 'kotlin',
  title: 'Dzienny raport sprzedaży',
  summary: 'Zadanie nocne pobiera sprzedaż z danego dnia, sumuje ilości per produkt, buduje tabelę HTML i zapisuje ją do pliku.',
  code,
  bugs: [
    {
      lines: [14, 15, 16, 17],
      category: 'SOLID',
      hint: 'Gdzie zmienisz kod, jeśli raport ma być w PDF zamiast HTML?',
      description: 'SRP: run jednocześnie agreguje dane i formatuje HTML. Wydziel formatowanie do osobnej klasy (np. SalesReportFormatter / interfejs ReportRenderer), a run niech tylko łączy kroki.',
    },
    {
      lines: [19],
      category: 'SOLID',
      hint: 'Jak przetestować run bez zapisu na dysk?',
      description: 'DIP: zapis przez File z wpisaną ścieżką na sztywno wiąże job z systemem plików. Wstrzyknij abstrakcję, np. ReportStorage.save(name, content).',
    },
  ],
} satisfies Task;
