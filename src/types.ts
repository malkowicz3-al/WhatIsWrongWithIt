export type Language = 'kotlin' | 'go' | 'react' | 'general';

export const LANGUAGES = {
  kotlin: { label: 'Kotlin', prefix: 'kt', prism: 'kotlin' },
  go: { label: 'Go', prefix: 'go', prism: 'go' },
  react: { label: 'React', prefix: 're', prism: 'tsx' },
  general: { label: 'Ogólne', prefix: 'gn', prism: 'python' },
} as const satisfies Record<Language, { label: string; prefix: string; prism: string }>;

export const CATEGORIES = ['SOLID', 'DRY', 'KISS', 'Clean Code', 'wydajność', 'logika', 'semantyka'] as const;

export interface Bug {
  lines: number[]; // 1-based
  category: (typeof CATEGORIES)[number];
  hint: string;
  description: string;
}

export interface Task {
  id: string;
  language: Language;
  title: string;
  summary: string;
  code: string;
  bugs: Bug[];
}

export interface TaskState {
  selected: number[];
  hints?: number[]; // indeksy błędów z włączoną podpowiedzią (podświetlenie); brak = []
  hintsShown?: number[]; // indeksy błędów, których podpowiedź kiedykolwiek włączono (tylko rośnie); brak = []
}

export interface Session {
  index: number; // === tasks.length -> koniec zestawu (raport / podziękowanie)
  visited: number; // najwyższy odwiedzony index; zadania do niego włącznie są omówione
  ended?: boolean; // rekruter kliknął „Zakończ”: nawigacja zablokowana
  rev: number; // licznik zmian; synchronizacja przyjmuje tylko wyższy rev
  by: string; // id okna, które zrobiło ostatnią zmianę; remis rev wygrywa większe by
  tasks: Record<string, TaskState>;
}
