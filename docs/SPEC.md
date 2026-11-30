# WhatIsWrongWithIt — specyfikacja

Narzędzie dla rekrutera do szybkiej weryfikacji programisty: kandydat widzi kod z celowymi, prostymi błędami
i mówi, gdzie są. Rekruter w drugim oknie widzi wszystkie błędy z opisami.

## Ustalenia (zatwierdzone przez użytkownika)

1. **Stack:** React + Vite + TypeScript, statyczna SPA, bez backendu i bazy. Podświetlanie składni: `prism-react-renderer` (renderuje linia po linii). Testy: Vitest.
2. **Dwa okna tej samej przeglądarki:**
   - **Okno kandydata** — rekruter je udostępnia na ekranie. Nad kodem tytuł i `summary` zadania. Kod z numerami linii, zaznaczanie linii (kandydat dyktuje), żółta okolica podpowiedzi, poprzednie/następne, „Wyczyść zaznaczenia” (tylko zaznaczenia). NIGDY nie pokazuje oceny ani odpowiedzi (kategorii, hintów, opisów, kolorów wyników, liczników). Na końcu zestawu (i po „Zakończ”) neutralny ekran „Dziękujemy, to wszystkie zadania”.
   - **Okno rekrutera** — popup otwierany przy starcie. Linie błędów podświetlone, zaznaczenia kandydata widoczne. W panelu przy każdym błędzie `hint`, `description` i status na żywo „Wskazany” / „Niewskazany” (+ „z podpowiedzią”); zaznaczenia poza błędami neutralnie: „Inne uwagi kandydata: linie 12, 18”. „Zakończ” w pasku (z potwierdzeniem).
   - Synchronizacja na żywo przez `BroadcastChannel`: zaznaczenia, bieżące zadanie, podpowiedzi, zakończenie. Nawigacja synchronizuje się w obie strony.
3. **Ekran startowy:** wybór JEDNEGO języka (Kotlin / Go / React / Ogólne) + liczba zadań X → „Zacznij”: losowanie bez powtórzeń, okno rekrutera jako popup, bieżące okno przechodzi na widok kandydata. Pole klucza + „Otwórz zestaw” działa tak samo. Zablokowany popup → komunikat, jak zezwolić na wyskakujące okna; okno zostaje na starcie.
4. **Klucz zestawu** = lista ID zadań, np. `kt-03.kt-07.kt-12`; działa też w URL (np. `#/candidate/kt-03.kt-07` i `#/recruiter/kt-03.kt-07`). Nieznane ID → czytelny błąd.
5. **Zaznaczanie:** całe linie, klik w linię/numer przełącza zaznaczenie. Błąd trafiony, jeśli zaznaczono którąkolwiek z jego linii.
6. **Ocena na żywo, bez „Sprawdź”:** wynik widzi wyłącznie rekruter, na bieżąco w panelu błędów.
7. **Podpowiedź wizualna:** w panelu rekrutera przy każdym błędzie przełącznik „Podpowiedz” / „Ukryj podpowiedź”. U kandydata podświetla się okolica błędu (±2 linie, przycięte do kodu) ciepłym żółtym tłem — bez wskazania dokładnej linii i bez treści hinta; kilka podpowiedzi = suma obszarów. Błąd, którego podpowiedź kiedykolwiek włączono, liczy się jako „z podpowiedzią”. „Wyczyść zaznaczenia” nie czyści podpowiedzi.
8. **Nawigacja i raport:** jedno zadanie na ekranie, poprzednie/następne, postęp „2/5”. Po ostatnim zadaniu (lub „Zakończ”) rekruter widzi raport: per zadanie „wskazane X/Y, z podpowiedzią Z, inne uwagi N” + suma; zadania nieomówione (nieodwiedzone, bez zaznaczeń i podpowiedzi) jako „nie omówione”, nieliczone do sumy. Po „Zakończ” nawigacja zablokowana; „Nowy zestaw” wraca na start.
9. **Język:** UI i opisy po polsku; kod i komentarze w kodzie po angielsku.
10. **Poza zakresem:** zestawy wielojęzyczne, C++/Python (później — model danych ma to umożliwiać przez samo dodanie plików), timer, logowanie, zapis wyników, historia.

## Model danych zadania

```ts
type Language = 'kotlin' | 'go' | 'react';
interface Bug {
  lines: number[];          // 1-based, numery linii w `code`
  category: 'SOLID' | 'DRY' | 'KISS' | 'Clean Code' | 'wydajność' | 'logika';
  hint: string;             // krótka podpowiedź do przeczytania kandydatowi
  description: string;      // co jest nie tak i jak poprawić (zwięźle)
}
interface Task {
  id: string;               // np. 'kt-03', 'go-11', 're-05'; unikalne
  language: Language;
  title: string;            // neutralny tytuł, NIE zdradza błędu
  summary: string;          // jedno zdanie: co ten kod robi
  code: string;             // bez znaczników błędów, bez komentarzy zdradzających błąd
  bugs: Bug[];              // 1–2
}
```

Jedno zadanie = jeden plik TS w `src/tasks/<language>/`. Kod jako template string (uwaga na `${` i backticki w kodzie Kotlin/Go/TSX — trzeba escapować).

## Baza zadań

- 30 zadań na język (losowanie z puli). Każde 10–35 linii, 1–2 błędy — jedno zadanie = jedna-dwie konkretne rzeczy do znalezienia.
- **Profil treści:** OCZYWISTE błędy projektowe i implementacyjne, widoczne po samym przeczytaniu kodu — SOLID, DRY, KISS, Clean Code, oczywista wydajność i logika. Każdy błąd czytelny dla mid-developera w ~30 s. Bez wiedzy specjalistycznej (JPA, kryptografia, path traversal) i bez subtelnych pułapek bezpieczeństwa/współbieżności.
- Błąd obejmujący kilka linii → `lines` = linie, które kandydat naturalnie wskaże (nie cały blok). Linie różnych błędów się nie pokrywają. `description` zaczyna się od nazwy zasady, gdy pasuje (np. „SRP: …”).
- **Kotlin:** serwisy/klasy domenowe — metoda-kombajn (SRP), if-y na typ (OCP), `new` zależności w środku (DIP), stringi-kody, magiczne liczby, flagi Boolean, `findAll().filter` zamiast `findById`.
- **Go:** serwisy, handlery, struktury — stringi-kody zamiast `error`, za szeroki interfejs (ISP), twarde zależności, zagnieżdżone if-y (KISS), powielona obsługa błędów.
- **React:** TSX — komponent-kombajn, powielone handlery, logika biznesowa w JSX, prop drilling, nadmiarowy stan, zagnieżdżone ternary, magiczne wartości, filtrowanie/sortowanie dużej listy w każdym renderze, fetch całej listy dla jednego elementu.
- Poza celowymi błędami kod sensowny i bez innych oczywistych problemów (żeby nie było fałszywych alarmów). Żadnych komentarzy zdradzających błąd, tytuł neutralny.

## Testy

- Logika punktacji: wskazane / niewskazane / inne uwagi; raport (omówione / nie omówione).
- Walidacja całej bazy: unikalne ID, prefiks ID zgodny z językiem, numery linii w zakresie `code`, 10–35 linii, 1–2 błędy, niepuste pola.

## Kierunek wizualny

Minimalizm w duchu aktualnego Apple / Samsung One UI, light theme na start (tokeny tak, by dark dało się dodać później).
Główne zadanie interfejsu: **kod czytelny na udostępnionym ekranie** i **niemożliwa pomyłka okien**.

**Kolory (tokeny CSS):**
- `--bg` #EEF0F3 — chłodne, jasne tło (nie kremowe)
- `--surface` #FFFFFF — arkusz z kodem
- `--ink` #1B1D21 — tekst, `--muted` #6A717D
- `--accent` #2F5BEA — zaznaczenie linii (marker w marginesie + delikatne tło linii ~8% alfa)
- `--hint` #F5C400 — okolica podpowiedzi (samo tło, bez paska i markera)
- Linie błędów (tylko rekruter) #E5484D (tło w niskiej alfa + pasek); wskaźnik połączenia #17A05D
- Okno rekrutera: pasek górny ciemny grafitowy #24272D z białym tekstem „Widok rekrutera” — od razu widać, którego okna NIE udostępniać. Okno kandydata ma jasny, półprzezroczysty pasek.

**Typografia:** UI — Geist (`@fontsource-variable/geist`), kod — JetBrains Mono (`@fontsource-variable/jetbrains-mono`; język Kotlina, naturalny wybór). Kod duży: 16–17px, line-height ~1.65, żeby był czytelny po kompresji wideo. Sentence case, bez etykiet ALL CAPS, bez ozdobnych eyebrowów.

**Układ:**
```
Start:            [   WhatIsWrongWithIt   ]
                  [ Kotlin | Go | React | Ogólne ]  ← segmented control (styl iOS)
                  [ −  5 zadań  + ]        ← stepper
                  [      Zacznij      ]
                  ─────────
                  [ klucz zestawu.... ] [Otwórz zestaw]

Zadanie (kandydat):
  ┌ pasek (blur): tytuł · klucz · ●●○○○ postęp · ‹ › ┐
  │  ┌──────── arkusz kodu (radius 20) ─────────┐     │
  │  │ 12 ● fun getUser(id: Long) ...            │     │
  │  └───────────────────────────────────────────┘     │
  │      [Wyczyść zaznaczenia]                         │

Zadanie (rekruter): arkusz kodu po lewej, po prawej panel z listą błędów
  (kategoria, hint, description); hover na błędzie podświetla jego linie;
  znaczniki zaznaczeń kandydata widoczne na żywo.
```
Wszystko wyrównane do lewej w obrębie arkusza; ekran startowy wyśrodkowany.

**Zasady:**
- Odważny jest tylko jeden element: marker w marginesie (kropka przy numerze linii), która pojawia się z lekką animacją spring po kliknięciu. Reszta cicha.
- Promienie hierarchiczne: arkusz 20px, przyciski pill, segmented 12px. Cienie bardzo miękkie, najwyżej jeden poziom.
- Brak gradientów dekoracyjnych, brak kart w kafelkach.
- Focus z klawiatury widoczny, `prefers-reduced-motion` respektowane, kontrast AA.
