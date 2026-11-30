export type Language = 'kotlin' | 'go' | 'react';

export const LANGUAGES = {
  kotlin: { label: 'Kotlin', prefix: 'kt', prism: 'kotlin' },
  go: { label: 'Go', prefix: 'go', prism: 'go' },
  react: { label: 'React', prefix: 're', prism: 'tsx' },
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
  checked: boolean;
  hints?: number[]; // indeksy błędów z włączoną podpowiedzią (podświetlenie); brak = []
  hintsShown?: number[]; // indeksy błędów, których podpowiedź kiedykolwiek włączono (tylko rośnie); brak = []
}

export interface Session {
  index: number; // === tasks.length -> podsumowanie
  tasks: Record<string, TaskState>;
}
