# Plan implementacji

Źródła: docs/SPEC.md, docs/ARCHITECTURE.md, docs/adr/0001-kod-zadan-jako-pliki-raw.md.

## Faza A — szkielet + 3 zadania wzorcowe (jeden coder)

A1. `package.json`: skrypty `dev`, `build` (`tsc --noEmit && vite build`), `test` (`vitest run`). Deps: react, react-dom, prism-react-renderer (v2), @fontsource-variable/geist, @fontsource-variable/jetbrains-mono. Dev: vite, @vitejs/plugin-react, typescript, vitest, @types/react, @types/react-dom. `npm install`. `.gitignore` (node_modules, dist).
A2. `tsconfig.json` (strict, jsx react-jsx, moduleResolution bundler, include src, types vite/client); `vite.config.ts` (plugin react + `test: { environment: 'node' }`, `defineConfig` z `vitest/config`); `index.html`; `src/vite-env.d.ts`.
A3. `src/types.ts`: `Language`, `LANGUAGES` (label, prefix, prism), `CATEGORIES` (5 kategorii; `Bug.category` wyprowadzony z niej), `Bug`, `Task`, `TaskState`, `Session`.
A4. `src/score.ts` + `src/score.test.ts` (wszystkie trafione, nic, bug wieloliniowy trafiony jedną linią, fałszywe alarmy, linia wspólna dwóch bugów).
A5. `src/tasks/index.ts`: glob `./*/*.ts` eager; normalizacja `replace(/\r\n/g,'\n').trimEnd()`; `TASKS`, `byId`, `tasksOf(lang)`, `drawKey(lang, n, rand=Math.random)` (Fisher-Yates, n ograniczone, join('.')), `parseKey` → `{tasks}` | `{unknown}`.
A6. `src/tasks/tasks.test.ts`: unikalne ID, prefiks `LANGUAGES[language].prefix + '-'` i format `xx-NN`, 2–4 bugi, `lines` niepuste i w zakresie, niepuste title/summary/code/hint/description, kategoria z CATEGORIES, ≥1 zadanie na język, title bez „bug”/„błąd”, code bez `BUG`/`FIXME` (case-insensitive); drawKey (bez powtórzeń, długość, clamp), parseKey (nieznane ID). Test generyczny — NIE zakłada 15 zadań.
A7. Zadania wzorcowe: `src/tasks/kotlin/kt-01.{ts,txt}` (Spring: findAll().filter{} + `!!`), `src/tasks/go/go-01.{ts,txt}` (ignorowany błąd + http.Get bez Body.Close), `src/tasks/react/re-01.{ts,txt}` (useEffect bez cleanupu + brak key).
A8. `src/session.ts`: `useSession(key)` jak w ARCHITECTURE (kanał `wiwwi:`+key, hello/state, postMessage w `update`, close w cleanupie, flaga „połączono”).
A9. UI: `main.tsx`, `App.tsx` (useHash, routing, błąd klucza), `components/Start.tsx`, `TaskScreen.tsx` (prop role), `CodeSheet.tsx`, `BugPanel.tsx` (renderowany tylko dla recruiter), `Summary.tsx`, `styles.css` — wg kierunku wizualnego SPEC. „Rekruter” na starcie: `window.open('#/recruiter/'+key)` + przejście na `#/candidate/<klucz>`.
A10. Zaraz po `npm install` sprawdź, czy `Prism.languages` z prism-react-renderer ma kotlin, go, tsx. Jeśli brak: `prismjs` + `src/prism-extra.ts` (globalThis.Prism = Prism; import prism-kotlin / prism-go), import w main.tsx.
A11. Gotowe gdy: `npm run build` i `npm test` zielone; 3 wzorcowe zadania mają zweryfikowane numery linii.

## Faza B — baza zadań (3 coderów równolegle, każdy tylko w `src/tasks/<lang>/`)

| Katalog | Pliki | ID |
|---|---|---|
| `src/tasks/kotlin/` | kt-02..kt-15 | `kt-NN`, language 'kotlin' |
| `src/tasks/go/` | go-02..go-15 | `go-NN`, language 'go' |
| `src/tasks/react/` | re-02..re-15 | `re-NN`, language 'react' |

Zasady:
1. Format jak w `*-01` (przeczytaj najpierw): `xx-NN.txt` = czysty kod, bez escapowania, bez komentarzy zdradzających błąd, po angielsku; `xx-NN.ts` = `import code from './xx-NN.txt?raw'; export default {...} satisfies Task;`.
2. 20–60 linii, 2–4 proste błędy, mieszanka kategorii (logika | wydajność | nie działa | bezpieczeństwo | współbieżność), bez powtarzania tego samego błędu w wielu zadaniach. Tytuł neutralny, `summary` jedno zdanie, `hint` krótka podpowiedź, `description` co nie tak + jak poprawić. Opisy po polsku. Kod realistyczny i kompilowalny poza celowymi błędami.
3. Tematyka wg SPEC (Kotlin: Spring/N+1/findAll().filter/transakcje/`!!`/kolekcje/data class/coroutines, bez Androida; Go: błędy, defer w pętli, mapa z wielu goroutine, wycieki, nil map, http bez timeoutu/Body.Close, warstwy repo/service, BEZ pułapki zmiennej pętli; React TSX: deps useEffect, key, mutowanie stanu, stale closure, cleanup, re-rendery, fetch bez błędów/wyścigów).
4. Numery linii 1-based względem `.txt`; po każdym zadaniu zweryfikuj mechanicznie (Grep z -n na pliku), że każda wskazana linia zawiera błąd. Bez pustej linii na końcu.
5. `npm test` po kilku zadaniach i na końcu; nie zmieniaj testów, `index.ts`, `types.ts` ani cudzych katalogów; NIE uruchamiaj `npm install` ani `npm run build`.

Po fazie B koordynator dodaje test „15 zadań na język”, uruchamia build + test, potem code review.
