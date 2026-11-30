import code from './re-30.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-30',
  language: 'react',
  title: 'Ocena w gwiazdkach',
  summary: 'Komponent pozwala ocenić produkt w skali od 1 do 5 gwiazdek i pokazuje bieżącą ocenę. Ocena jest kontrolowana przez formularz recenzji (value/onChange).',
  code,
  bugs: [
    {
      lines: [5, 6],
      category: 'KISS',
      hint: 'Co dają useMemo i useCallback w tym miejscu?',
      description: 'KISS: useMemo dla sklejenia stringa i useCallback opakowujący onChange nic nie przyspieszają (strzałki w onClick i tak powstają przy każdym renderze), a tylko zaciemniają kod. Usuń je: `${value} / 5` w JSX i onClick={() => onChange(n)}.',
    },
    {
      lines: [10, 11, 12, 13, 14],
      category: 'DRY',
      hint: 'Co trzeba zmienić, żeby skala miała 10 gwiazdek?',
      description: 'DRY: pięć skopiowanych przycisków różni się tylko liczbą. Wyrenderuj je z listy: [1, 2, 3, 4, 5].map(n => <button key={n} ...>) albo Array.from({ length: MAX_STARS }, ...).',
    },
    {
      lines: [4],
      category: 'semantyka',
      hint: 'Co pokażą gwiazdki, gdy formularz ustawi value na 0?',
      description: 'Props skopiowany do stanu: useState(value) czyta props tylko przy pierwszym renderze, więc gdy rodzic zmieni value (wyzeruje ocenę po wysłaniu recenzji), gwiazdki dalej pokazują starą ocenę — są dwa rozjeżdżające się źródła prawdy. Komponent kontrolowany nie potrzebuje własnego stanu: używaj value i wołaj tylko onChange(stars).',
    },
  ],
} satisfies Task;
