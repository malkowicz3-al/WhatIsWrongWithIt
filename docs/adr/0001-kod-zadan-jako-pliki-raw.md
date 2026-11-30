# 0001. Kod zadań w plikach .txt importowanych przez ?raw

## Kontekst
SPEC zakłada jedno zadanie = jeden plik TS z kodem w template stringu. Kod Kotlin (`"${x}"`), Go (raw stringi w backtickach) i TSX (template literale) zawiera backticki i `${`, które trzeba escapować. `String.raw` tego nie rozwiązuje (interpolacja i backtick nadal działają). Błędne escapowanie zmienia kod po cichu, a zadań ma być 45. Format jest trudny do zmiany po napisaniu bazy.

## Decyzja
Każde zadanie to para plików w `src/tasks/<language>/`: `<id>.ts` (metadane, `export default {...} satisfies Task`) oraz `<id>.txt` (kod 1:1), importowany przez `import code from './<id>.txt?raw'`. Rejestr normalizuje `\r\n` -> `\n` i `trimEnd()`. Rozszerzenie `.txt`, nie `.kt/.go/.tsx`, żeby celowo błędny kod nie trafiał do `tsc`/lintera.

## Konsekwencje
- Zero escapowania; numer linii w edytorze = numer w `bugs.lines`.
- Model danych `Task` bez zmian (`code: string`); zmiana tylko w sposobie przechowywania.
- Dwa pliki na zadanie zamiast jednego; brak podświetlania składni przy edycji `.txt`.
- Wymaga `vite/client` w typach (`?raw`); Vitest obsługuje `?raw` i `import.meta.glob` natywnie.
