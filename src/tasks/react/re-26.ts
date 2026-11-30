import code from './re-26.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-26',
  language: 'react',
  title: 'Przyciski',
  summary: 'Zestaw przycisków aplikacji w trzech odmianach: główny, drugorzędny i niebezpieczny, oraz element w wyglądzie przycisku przenoszący na inną stronę (np. „Zobacz szczegóły” na liście zamówień).',
  code,
  bugs: [
    {
      lines: [8, 9, 10, 12, 13, 14, 16, 17, 18],
      category: 'DRY',
      hint: 'Czym różnią się te trzy komponenty?',
      description: 'DRY: trzy skopiowane komponenty różnią się tylko klasą CSS — każdą zmianę (np. dodanie disabled) trzeba wprowadzać trzy razy. Jeden komponent Button z propem variant: \'primary\' | \'secondary\' | \'danger\' i className={`btn btn-${variant}`}.',
    },
    {
      lines: [20, 21],
      category: 'semantyka',
      hint: 'Czy da się otworzyć ten „link” w nowej karcie?',
      description: 'Przycisk udający link: nawigacja przez <button> + window.location działa tylko na zwykłe kliknięcie — nie ma otwierania w nowej karcie (Ctrl/środkowy przycisk), kopiowania adresu, podglądu URL, a czytnik ekranu i roboty wyszukiwarek nie widzą linku; do tego przeładowuje całą aplikację. Nawigacja to <a href={href} className="btn btn-link"> (albo Link routera).',
    },
  ],
} satisfies Task;
