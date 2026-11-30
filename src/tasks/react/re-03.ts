import code from './re-03.txt?raw';
import type { Task } from '../../types';

export default {
  id: 're-03',
  language: 'react',
  title: 'Formularz rejestracji',
  summary: 'Formularz zakłada konto na podstawie e-maila i hasła; przycisk jest aktywny dopiero dla poprawnych danych.',
  code,
  bugs: [
    {
      lines: [16],
      category: 'Clean Code',
      hint: 'Jakie reguły decydują o tym, czy można się zarejestrować?',
      description: 'Clean Code: reguły walidacji z magicznymi liczbami wpisane wprost w JSX. Wynieś je do nazwanej funkcji isValid(email, password) poza komponentem (łatwej do przetestowania) ze stałymi MIN_PASSWORD_LENGTH, MAX_PASSWORD_LENGTH.',
    },
  ],
} satisfies Task;
