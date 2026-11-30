import code from './gn-28.txt?raw';
import type { Task } from '../../types';

export default {
  id: 'gn-28',
  language: 'general',
  title: 'Szablony dokumentów',
  summary: 'Szablon dokumentu ma tytuł i sekcje; z szablonu tworzy się dokument dla klienta, który można wyrenderować do HTML, wysłać mailem i zapisać w bazie.',
  code,
  bugs: [
    {
      lines: [7, 8],
      category: 'semantyka',
      hint: 'Ile list sekcji istnieje po copy(self)?',
      description: 'Płytka kopia: copy(self) kopiuje obiekt, ale _sections dokumentu i szablonu to ta sama lista — każdy nowy dokument dopisuje „Prepared for …” do szablonu i wszystkich kolejnych dokumentów. Skopiuj też listę sekcji (albo utwórz nowy obiekt z copy(self._sections) + nowa sekcja).',
    },
    {
      lines: [17, 18, 20, 21],
      category: 'SOLID',
      hint: 'Ile powodów do zmiany ma ta klasa?',
      description: 'SRP: szablon odpowiada za treść, renderowanie, wysyłkę maili i zapis do bazy. Wydziel wysyłkę (DocumentMailer) i zapis (TemplateRepository); szablon zostaje przy treści.',
    },
  ],
} satisfies Task;
