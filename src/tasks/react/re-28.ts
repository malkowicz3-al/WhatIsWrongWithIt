import code from './re-28.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-28',
  language: 'react',
  title: 'Raport sprzedaży',
  summary: 'Raport sumuje sprzedaż z kilkuset tysięcy wierszy według regionów i pokazuje ranking; obok jest pole na notatki, które zapisują się automatycznie w przeglądarce.',
  code,
  bugs: [
    {
      lines: [12, 13, 14],
      category: 'wydajność',
      hint: 'Co się dzieje po każdym znaku wpisanym w notatce?',
      description: 'Wydajność: sumowanie kilkuset tysięcy wierszy i sortowanie wykonuje się przy każdym renderze, czyli po każdym znaku w notatce. Opakuj obliczenie w useMemo(..., [rows]) (albo wydziel notatkę do osobnego komponentu).',
    },
    {
      lines: [10],
      category: 'semantyka',
      hint: 'Do czego służy useMemo?',
      description: 'Efekt uboczny w useMemo: useMemo służy do zapamiętywania wyliczonej wartości i wykonuje się w trakcie renderu — zapis do localStorage dzieje się też w renderach, które React porzuci (StrictMode, przerwany render), a React może w każdej chwili wyrzucić memo i policzyć je ponownie. Zapis to efekt: useEffect(() => localStorage.setItem(\'report-note\', note), [note]).',
    },
  ],
} satisfies Task;
