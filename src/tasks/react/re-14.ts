import code from './re-14.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-14',
  language: 'react',
  title: 'Szczegóły zamówienia',
  summary: 'Komponent pobiera zamówienie po jego ID i pokazuje numer oraz aktualny status.',
  code,
  bugs: [
    {
      lines: [14, 16],
      category: 'wydajność',
      hint: 'Ile zamówień trzeba pobrać, żeby pokazać jedno?',
      description: 'Wydajność: pobierane są wszystkie zamówienia, żeby znaleźć jedno po ID (a gdy go brak, ekran zostaje na „Loading”). Użyj fetch(`/api/orders/${orderId}`) i obsłuż 404.',
    },
    {
      lines: [26, 27, 28],
      category: 'Clean Code',
      hint: 'Co znaczy status 3, 4 albo 9?',
      description: 'Clean Code: magiczne kody statusu. Zastąp je unią stringów (\'shipped\' | \'delivered\' | \'cancelled\') albo nazwanymi stałymi i mapą status → etykieta.',
    },
  ],
} satisfies Task;
