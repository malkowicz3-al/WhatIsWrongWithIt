import { useState, type CSSProperties } from 'react';
import { LANGUAGES, type Language } from '../types';
import { drawKey, tasksOf } from '../tasks';

const LANGS = Object.keys(LANGUAGES) as Language[];

function tasksLabel(n: number) {
  const few = n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14);
  return `${n} ${n === 1 ? 'zadanie' : few ? 'zadania' : 'zadań'}`;
}

export function Start() {
  const [lang, setLang] = useState<Language>('kotlin');
  const [count, setCount] = useState(5);
  const [key, setKey] = useState('');
  const max = tasksOf(lang).length;
  const n = Math.max(1, Math.min(count, max));
  const cleanKey = key.trim().toLowerCase();

  const openRecruiter = () => {
    window.open('#/recruiter/' + cleanKey, '_blank', 'popup,width=1280,height=900');
    location.hash = '#/candidate/' + cleanKey;
  };

  return (
    <main className="center start">
      <h1 className="title">WhatIsWrongWithIt</h1>
      <p className="muted lead">Kandydat wskazuje błędy w kodzie, rekruter widzi odpowiedzi w drugim oknie.</p>

      <div className="seg" role="radiogroup" aria-label="Język" style={{ '--n': LANGS.length, '--idx': LANGS.indexOf(lang) } as CSSProperties}>
        <span className="seg-thumb" aria-hidden />
        {LANGS.map(l => (
          <label key={l}>
            <input className="sr-only" type="radio" name="lang" checked={lang === l} onChange={() => setLang(l)} />
            {LANGUAGES[l].label}
          </label>
        ))}
      </div>

      <div className="stepper">
        <button type="button" className="round" aria-label="Mniej zadań" disabled={n <= 1} onClick={() => setCount(n - 1)}>
          <svg viewBox="0 0 16 16" aria-hidden><path d="M3 8h10" /></svg>
        </button>
        <output aria-live="polite">{tasksLabel(n)}</output>
        <button type="button" className="round" aria-label="Więcej zadań" disabled={n >= max} onClick={() => setCount(n + 1)}>
          <svg viewBox="0 0 16 16" aria-hidden><path d="M3 8h10M8 3v10" /></svg>
        </button>
      </div>

      <button type="button" className="btn primary wide" disabled={!max} onClick={() => setKey(drawKey(lang, n))}>
        Losuj zestaw
      </button>

      <hr />

      <form className="key-row" onSubmit={e => { e.preventDefault(); location.hash = '#/candidate/' + cleanKey; }}>
        <input
          className="input"
          aria-label="Klucz zestawu"
          placeholder="np. kt-01.kt-02"
          spellCheck={false}
          autoComplete="off"
          value={key}
          onChange={e => setKey(e.target.value)}
        />
        <button className="btn" disabled={!cleanKey}>Kandydat</button>
        <button type="button" className="btn" disabled={!cleanKey} onClick={openRecruiter}>Rekruter</button>
      </form>
      <p className="muted note">„Rekruter” otwiera widok rekrutera w nowym oknie, a to okno staje się oknem kandydata do udostępnienia.</p>
    </main>
  );
}
