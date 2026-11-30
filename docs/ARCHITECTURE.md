# Architektura — WhatIsWrongWithIt

Statyczna SPA (React + Vite + TS). Bez backendu, routera i state managera. Wymagania: `docs/SPEC.md`.

## Struktura

```
index.html
package.json, tsconfig.json, vite.config.ts      # vite.config: plugin react + test: { environment: 'node' }
src/
  main.tsx            # createRoot, importy fontów i styles.css
  App.tsx             # hash routing (useHash) -> Start | TaskScreen | błąd klucza
  styles.css          # tokeny (custom properties) + wszystkie style, zwykły CSS
  vite-env.d.ts       # /// <reference types="vite/client" /> (typy dla ?raw i import.meta.glob)
  types.ts            # Language, LANGUAGES, Bug, Task, TaskState, Session
  score.ts            # czysta funkcja score()
  score.test.ts
  session.ts          # useSession(key): stan sesji + BroadcastChannel
  components/
    Start.tsx         # segmented control, stepper, losowanie, pole klucza
    TaskScreen.tsx    # pasek, nawigacja, Wyczyść zaznaczenia, Zakończ, ekran podziękowania; prop role: 'candidate' | 'recruiter'
    CodeSheet.tsx     # prism-react-renderer, numery linii, markery, linie błędów (rekruter), okolica podpowiedzi
    BugPanel.tsx      # tylko rekruter: summary, inne uwagi, błędy (kategoria, hint, description, Wskazany/Niewskazany), hover
    Summary.tsx       # tylko rekruter: raport końcowy
  tasks/
    index.ts          # rejestr: TASKS, byId, drawKey(), parseKey()
    tasks.test.ts     # walidacja całej bazy
    kotlin/kt-01.ts + kt-01.txt ... kt-15.*
    go/go-01.ts + go-01.txt ...
    react/re-01.ts + re-01.txt ...
```

Bez osobnych hooków/utili „na zapas”: `useHash` to 6 linii w `App.tsx`, `useSession` jedyny niebanalny hook.

## Zadania i rejestracja

Zadanie = para plików: `kt-03.ts` (metadane) + `kt-03.txt` (kod, bez żadnego escapowania).

```ts
// src/tasks/kotlin/kt-03.ts
import code from './kt-03.txt?raw';
import type { Task } from '../../types';
export default { id: 'kt-03', language: 'kotlin', title: '…', summary: '…', code, bugs: [ … ] } satisfies Task;
```

```ts
// src/tasks/index.ts
const mods = import.meta.glob<{ default: Task }>('./*/*.ts', { eager: true });
export const TASKS = Object.values(mods).map(m => ({
  ...m.default,
  code: m.default.code.replace(/\r\n/g, '\n').trimEnd(), // CRLF z Windows/git i końcowy \n psułyby numery linii
}));
export const byId = new Map(TASKS.map(t => [t.id, t]));
export function drawKey(lang: Language, n: number, rand = Math.random): string  // Fisher-Yates, bez powtórzeń, join('.')
export function parseKey(key: string): { tasks: Task[] } | { unknown: string[] } // split('.'), filter(Boolean)
```

Wzorzec `./*/*.ts` nie łapie `index.ts` ani `tasks.test.ts` (leżą w `tasks/`, nie w podkatalogu).

**Nowy język** (np. C++): dodać `'cpp'` do `Language`, wpis w `LANGUAGES`, katalog `src/tasks/cpp/`. Nic więcej.

```ts
export const LANGUAGES = {
  kotlin: { label: 'Kotlin', prefix: 'kt', prism: 'kotlin' },
  go:     { label: 'Go',     prefix: 'go', prism: 'go' },
  react:  { label: 'React',  prefix: 're', prism: 'tsx' },
} as const satisfies Record<Language, { label: string; prefix: string; prism: string }>;
```

`drawKey` przy `n` > liczby zadań języka ogranicza do dostępnych (stepper i tak ma max = liczba zadań).

## Routing (hash, bez biblioteki)

| Hash | Ekran |
|---|---|
| `#/` lub pusty | `Start` |
| `#/candidate/<klucz>` | `TaskScreen role="candidate"` |
| `#/recruiter/<klucz>` | `TaskScreen role="recruiter"` |
| inne / nieznane ID | komunikat błędu z listą nieznanych ID + link do `#/` |

`useHash()` = `useState(location.hash)` + listener `hashchange`. Parsowanie: `hash.slice(2).split('/')`.
Bieżący indeks zadania NIE jest w URL — jest w stanie sesji (synchronizowany), URL niesie tylko rolę i klucz.
„Zacznij” / „Otwórz zestaw”: `window.open('#/recruiter/' + key, '_blank', 'popup,…')`; `null` (popup zablokowany) → komunikat na starcie, bez przejścia; inaczej okno startowe przechodzi na `#/candidate/<klucz>`.

## Stan sesji

```ts
interface TaskState { selected: number[]; hints?: number[]; hintsShown?: number[] } // linie 1-based; hints = indeksy błędów z włączonym podświetleniem, hintsShown = kiedykolwiek włączone (tylko rośnie); brak = []
interface Session { index: number; visited: number; ended?: boolean; tasks: Record<string, TaskState> }
// visited = najwyższy odwiedzony index; index === tasks.length lub ended -> raport (rekruter) / podziękowanie (kandydat)
```

Brak wpisu w `tasks[id]` = `{ selected: [] }`. Kliknięcie linii: toggle w `selected` (tylko kandydat). Podpowiedź (tylko rekruter): toggle indeksu w `hints` (`toggleHint`); włączenie dopisuje też do `hintsShown`, więc ukryta podpowiedź nadal liczy się jako „z podpowiedzią”. Wyczyść zaznaczenia: `selected = []` (podpowiedzi zostają). Nawigacja: `index ± 1`, `visited = max(visited, index)` (obie role; zablokowana gdy `ended`). Zakończ (rekruter, `confirm`): `ended = true`.
Stan żyje tylko w pamięci okien; przeładowanie jednego okna odzyskuje stan z drugiego (patrz `hello`). Zamknięcie obu = utrata (zgodnie ze SPEC: bez zapisu wyników).

## Synchronizacja (BroadcastChannel)

- Kanał: `new BroadcastChannel('wiwwi:' + key)` — osobny na zestaw, różne klucze się nie mieszają.
- Wiadomości:
  ```ts
  type Msg = { type: 'hello' } | { type: 'state'; session: Session };
  ```
- Po otwarciu okno wysyła `hello`. Każde okno, które dostaje `hello`, odsyła `state` z pełnym stanem.
- Każda zmiana lokalna: oblicz nowy `Session`, ustaw lokalnie, wyślij `state` z pełnym stanem.
- Odebrany `state` zastępuje lokalny w całości. Ostatnia zmiana wygrywa; przy dwóch oknach i jednej osobie klikającej konflikty praktycznie nie występują.
- Kanał nie odbiera własnych wiadomości, więc odebranie `state` NIE wysyła niczego dalej (brak pętli).

```ts
export function useSession(key: string): [Session, (fn: (s: Session) => Session) => void]
// wewnątrz: useRef(current) + useState; update = next = fn(ref.current); ref = next; setState(next); ch.postMessage(...)
// useEffect([key]): otwórz kanał, onmessage, postMessage({type:'hello'}), cleanup: ch.close()
```
Wysyłka jest w `update`, nie w updaterze `setState` ani w efekcie na `session` (StrictMode podwójne wywołania / pętla echa).

## Punktacja (czysta funkcja)

```ts
// src/score.ts
export function score(bugs: Bug[], selected: number[], hintsShown: number[] = []): {
  found: number[];       // indeksy bugów z >= 1 zaznaczoną linią
  missed: number[];      // indeksy pozostałych bugów
  others: number[];      // zaznaczone linie nienależące do żadnego buga („inne uwagi”)
  hinted: number[];      // found z podpowiedzią (z hintsShown, także później ukrytą)
}
export function hintArea(bugs, hints, lineCount): Set<number> // suma okolic ±2 wokół każdej linii błędu, przycięta
export function report(tasks, session): (ReturnType<typeof score> | null)[] // null = nie omówione (index > visited i brak wpisu)
```
`score` liczy tylko okno rekrutera: `BugPanel` (status na żywo) i `Summary` (przez `report`).

## Testy (Vitest, środowisko node, bez jsdom)

- `score.test.ts`: wszystkie trafione, nic nie zaznaczone, bug wieloliniowy trafiony jedną linią, inne uwagi, linia wspólna dla dwóch bugów, `report` (nie omówione).
- `tasks.test.ts` (na `TASKS`): unikalne ID, `id.startsWith(LANGUAGES[language].prefix + '-')`, 2–4 bugi, każda linia w `1..code.split('\n').length`, niepuste `title/summary/code/hint/description`, kategoria z dozwolonej listy (sprawdza też TS), ≥ 1 zadanie na język. Dodatkowo `drawKey` (brak powtórzeń, długość) i `parseKey` (nieznane ID).
- Komponentów nie testujemy automatycznie — sprawdzane ręcznie w dwóch oknach.

## Zależności npm

| Pakiet | Po co |
|---|---|
| react, react-dom | UI |
| prism-react-renderer | podświetlanie linia po linii; ma wbudowane kotlin, go, tsx (bez osobnego prismjs) |
| @fontsource-variable/geist, @fontsource-variable/jetbrains-mono | fonty lokalnie, bez CDN |
| dev: vite, @vitejs/plugin-react, typescript, vitest | build, dev server, testy |
| dev: @types/react, @types/react-dom | typy dla TS (konieczne) |

Bez routera, state managera, UI kitów, CSS-in-JS, testing-library, jsdom.

## Decyzje

1. **Kod zadań w `.txt` importowanym przez `?raw`, nie template string / `String.raw`.** `String.raw` nadal wymaga escapowania backticków i `${` (interpolacja działa), co w Kotlinie (`"${x}"`), Go (raw stringi w backtickach) i TSX (template literale) to stałe źródło cichych błędów; `.txt` to zero escapowania, a numery linii w edytorze = numery w `bugs.lines`. Odstępstwo od „jeden plik TS” ze SPEC tylko w formie (para plików), model danych bez zmian. ADR 0001.
2. **`.txt`, nie `.kt/.go/.tsx`.** Celowo błędny `.tsx` w `src/` łapałby `tsc`/ESLint i psuł build; `.txt` jest obojętny dla toolingu.
3. **Pełny stan w każdej wiadomości** zamiast zdarzeń/diffów — stan to kilkaset bajtów, a nie trzeba numerów sekwencji ani scalania.
4. **Indeks zadania w sesji, nie w URL** — jedno źródło prawdy dla nawigacji synchronizowanej w obie strony.
5. **Jeden `TaskScreen` z `role`** zamiast dwóch ekranów — różnice (kolor paska, `BugPanel`, brak klikania) to kilka warunków.
6. **Animacje w CSS**: marker przez `@keyframes` (spring jako `cubic-bezier`); wyłączane w `@media (prefers-reduced-motion: reduce)`.
7. **Dark theme później**: wszystkie kolory tylko przez tokeny w `:root`; dark = jeden blok `[data-theme=dark]`/media query.

## Ryzyka

- **CRLF / końcowy newline** w `.txt` na Windows przesuwa lub psuje numerację — normalizacja w `tasks/index.ts` + test zakresu linii.
- **Rozjazd metadanych i kodu** (edycja `.txt` bez poprawy `bugs.lines`) — test łapie tylko linie poza zakresem, nie złą linię; autor zadania musi weryfikować wizualnie w widoku rekrutera.
- **BroadcastChannel działa tylko w tej samej przeglądarce i profilu, tym samym originie** — okno incognito albo inna przeglądarka nie zsynchronizuje się. Warto pokazać w pasku wskaźnik „połączono z drugim oknem” (ustawiany po odebraniu dowolnej wiadomości).
- **Wyścig przy starcie**: zmiana w nowym oknie przed nadejściem odpowiedzi na `hello` zostanie nadpisana. Akceptowalne (okno otwierane przed kliknięciem).
- **Nazwy gramatyk Prism**: zweryfikować przy scaffoldzie, że `kotlin` i `go` są w domyślnym bundlu prism-react-renderer v2; jeśli nie — import gramatyki z `prismjs/components` (jedna linia, bez nowej zależności poza prismjs).
- **Pomyłka okien**: jedyne zabezpieczenie to wygląd paska i brak oceny w oknie kandydata — `BugPanel` i `Summary` renderowane wyłącznie przy `role === 'recruiter'`, nigdy ukrywane CSS-em.
