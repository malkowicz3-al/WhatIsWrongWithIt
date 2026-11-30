import code from './re-14.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-14',
  language: 'react',
  title: 'Szczegóły zamówienia',
  summary: 'Komponent pobiera zamówienie po jego ID i pokazuje numer oraz aktualny status. Numer zamówienia można skopiować do schowka — wtedy obok pojawia się potwierdzenie „Copied!”.',
  code,
  bugs: [
    {
      lines: [15, 17],
      category: 'wydajność',
      hint: 'Ile zamówień trzeba pobrać, żeby pokazać jedno?',
      description: 'Wydajność: pobierane są wszystkie zamówienia, żeby znaleźć jedno po ID (a gdy go brak, ekran zostaje na „Loading”). Użyj fetch(`/api/orders/${orderId}`) i obsłuż 404.',
    },
    {
      lines: [31, 32, 33],
      category: 'Clean Code',
      hint: 'Co znaczy status 3, 4 albo 9?',
      description: 'Clean Code: magiczne kody statusu. Zastąp je unią stringów (\'shipped\' | \'delivered\' | \'cancelled\') albo nazwanymi stałymi i mapą status → etykieta.',
    },
    {
      lines: [12, 27, 30],
      category: 'semantyka',
      hint: 'Co sprawi, że komponent przerenderuje się po skopiowaniu?',
      description: 'useRef jako stan widoku: zmiana copied.current nie wywołuje renderu, więc „Copied!” nie pojawi się po kliknięciu (wyskoczy dopiero przy jakimś przypadkowym, późniejszym renderze). Wartość wyświetlana w UI to stan: const [copied, setCopied] = useState(false) i setCopied(true).',
    },
  ],
} satisfies Task;
