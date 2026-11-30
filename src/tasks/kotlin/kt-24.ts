import code from './kt-24.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-24',
  language: 'kotlin',
  title: 'Dzienny raport sprzedaży',
  summary: 'Zadanie nocne pobiera sprzedaż z danego dnia, sumuje ilości per produkt, buduje tabelę HTML i zapisuje ją do pliku; można je też uruchomić dla zakresu dat z pominięciem niedziel.',
  code,
  bugs: [
    {
      lines: [15, 16, 17, 18],
      category: 'SOLID',
      hint: 'Gdzie zmienisz kod, jeśli raport ma być w PDF zamiast HTML?',
      description: 'SRP: run jednocześnie agreguje dane i formatuje HTML. Wydziel formatowanie do osobnej klasy (np. SalesReportFormatter / interfejs ReportRenderer), a run niech tylko łączy kroki.',
    },
    {
      lines: [20],
      category: 'SOLID',
      hint: 'Jak przetestować run bez zapisu na dysk?',
      description: 'DIP: zapis przez File z wpisaną ścieżką na sztywno wiąże job z systemem plików. Wstrzyknij abstrakcję, np. ReportStorage.save(name, content).',
    },
    {
      lines: [25],
      category: 'semantyka',
      hint: 'Skąd wraca return w lambdzie forEach?',
      description: 'return w forEach: forEach na sekwencji jest inline, więc return wychodzi z całej runRange — pierwsza niedziela kończy generowanie wszystkich kolejnych raportów zamiast pominąć jeden dzień. Użyj return@forEach albo filter { it.dayOfWeek != DayOfWeek.SUNDAY }.',
    },
  ],
} satisfies Task;
