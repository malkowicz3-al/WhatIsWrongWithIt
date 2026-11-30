import code from './kt-12.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'kt-12',
  language: 'kotlin',
  title: 'Urządzenia biurowe',
  summary: 'Interfejs opisuje urządzenia biurowe (drukowanie, skanowanie, faks), a kolejka wydruku wysyła dokumenty do urządzenia i prowadzi historię wydrukowanych dokumentów.',
  code,
  bugs: [
    {
      lines: [3, 5, 6, 11, 12, 21],
      category: 'SOLID',
      hint: 'Dlaczego zwykła drukarka musi mieć metodę fax?',
      description: 'ISP: zbyt szeroki interfejs zmusza OfficePrinter do implementowania scan i fax przez rzucanie wyjątku, a PrintQueue zależy od metod, których nie używa. Rozbij na Printer, Scanner, Fax; MultiFunctionDevice implementuje wszystkie, PrintQueue przyjmuje tylko Printer.',
    },
    {
      lines: [22],
      category: 'semantyka',
      hint: 'Kto może zmienić historię wydruków?',
      description: 'Enkapsulacja: printed to publiczna MutableList — każdy może ją wyczyścić albo dopisać dokument, który nigdy nie został wydrukowany. Trzymaj listę prywatnie (private val _printed = mutableListOf<Document>()) i wystaw tylko odczyt: val printed: List<Document> get() = _printed.toList().',
    },
  ],
} satisfies Task;
