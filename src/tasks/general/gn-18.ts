import code from './gn-18.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-18',
  language: 'general',
  title: 'Analiza logów aplikacji',
  summary: 'Narzędzie przegląda linie logu i zlicza błędy (poziom ERROR) w poszczególnych godzinach, prowadząc też łączny licznik błędów.',
  code,
  bugs: [
    {
      lines: [4, 5, 6, 7],
      category: 'KISS',
      hint: 'Co już zwraca starts_with?',
      description: 'Przekombinowanie: if/else zwracające true/false dla wyrażenia, które samo jest booleanem. Wystarczy: return line.starts_with("ERROR").',
    },
    {
      lines: [12],
      category: 'logika',
      hint: 'Od której linii zaczyna się pętla?',
      description: 'Off-by-one: range(1, len(lines)) pomija pierwszą linię logu (plik nie ma nagłówka). Iteruj po wszystkich: for each line in lines.',
    },
    {
      lines: [1, 17],
      category: 'semantyka',
      hint: 'Co zawiera licznik po drugim wywołaniu?',
      description: 'Globalny stan współdzielony: ERROR_COUNT jest globalną zmienną modyfikowaną z funkcji — kumuluje się między wywołaniami i plikami, utrudnia testy i współbieżność. Łączną liczbę policz z wyniku (suma wartości per_hour) albo zwróć ją razem z wynikiem.',
    },
  ],
} satisfies Task;
