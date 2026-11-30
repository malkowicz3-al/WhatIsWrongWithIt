import code from './go-15.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-15',
  language: 'go',
  title: 'Klient API pogody',
  summary: 'Konstruktor tworzy klienta HTTP do zewnętrznego API pogodowego.',
  code,
  bugs: [
    {
      lines: [17],
      category: 'Clean Code',
      hint: 'Łatwo pomylić kolejność argumentów przy wywołaniu?',
      description: 'Długa lista parametrów, w tym cztery stringi pod rząd — przy wywołaniu nie widać, który jest który. Przyjmij strukturę Config z nazwanymi polami (NewClient(cfg Config)).',
    },
    {
      lines: [20, 21],
      category: 'logika',
      hint: 'Porównaj nazwy pól i przypisywane zmienne.',
      description: 'Zamienione wartości: apiKey dostaje userAgent i odwrotnie — klucz API poleci w nagłówku User-Agent. Powinno być apiKey: apiKey, userAgent: userAgent.',
    },
  ],
} satisfies Task;
