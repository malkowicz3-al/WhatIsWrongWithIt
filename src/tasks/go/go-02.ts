import code from './go-02.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'go-02',
  language: 'go',
  title: 'Faktury po terminie',
  summary: 'Reminder pobiera faktury ze Store i zwraca te, których termin płatności już minął.',
  code,
  bugs: [
    {
      lines: [11, 13, 14, 15, 16],
      category: 'SOLID',
      hint: 'Których metod Store faktycznie używa Reminder?',
      description: 'ISP: Reminder zależy od szerokiego interfejsu (zapis, klienci, eksport, backup), a używa tylko ListInvoices. Zdefiniuj po stronie Remindera mały interfejs, np. InvoiceLister { ListInvoices() []Invoice }.',
    },
    {
      lines: [24],
      category: 'logika',
      hint: 'Które faktury są po terminie?',
      description: 'Odwrócony warunek: After(now) zwraca faktury, których termin jeszcze nie minął. Powinno być inv.DueDate.Before(now).',
    },
  ],
} satisfies Task;
