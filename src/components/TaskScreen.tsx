import { useEffect, useState, type CSSProperties } from 'react';
import { score, toggleHint } from '../score';
import { useSession } from '../session';
import type { Task, TaskState } from '../types';
import { BugPanel } from './BugPanel';
import { CodeSheet } from './CodeSheet';
import { Summary } from './Summary';

const NONE: TaskState = { selected: [], checked: false };

interface Props {
  role: 'candidate' | 'recruiter';
  setKey: string;
  tasks: Task[];
}

export function TaskScreen({ role, setKey, tasks }: Props) {
  const [session, update, connected] = useSession(setKey);
  const [hover, setHover] = useState<number | null>(null);
  const recruiter = role === 'recruiter';
  const index = Math.min(session.index, tasks.length);
  const task = tasks[index] as Task | undefined;
  const state = (task && session.tasks[task.id]) || NONE;
  const hints = state.hints ?? [];
  const hintsShown = state.hintsShown ?? [];
  const result = task && score(task.bugs, state.selected, hintsShown);

  useEffect(() => {
    // Tytuł okna widać przy wyborze okna do udostępnienia.
    document.title = recruiter ? 'Widok rekrutera · WhatIsWrongWithIt' : 'WhatIsWrongWithIt';
  }, [recruiter]);

  const go = (i: number) => {
    setHover(null);
    update(s => ({ ...s, index: i }));
  };
  const setTaskState = (id: string, fn: (st: TaskState) => TaskState | null) =>
    update(s => {
      const next = fn(s.tasks[id] ?? NONE);
      const all = { ...s.tasks };
      if (next) all[id] = next;
      else delete all[id];
      return { ...s, tasks: all };
    });
  const toggle = (line: number) =>
    task &&
    setTaskState(task.id, st =>
      st.checked ? st : { ...st, selected: st.selected.includes(line) ? st.selected.filter(l => l !== line) : [...st.selected, line] },
    );

  const onHint = (bug: number) => task && setTaskState(task.id, st => toggleHint(st, bug));

  return (
    <div className={'screen ' + role}>
      <header className="bar">
        {recruiter && <span className="role-badge">Widok rekrutera</span>}
        <div className="bar-title">
          <strong>{task ? task.title : 'Podsumowanie'}</strong>
          <span className="bar-key">{setKey}</span>
        </div>
        <div className="progress" role="img" aria-label={task ? `Zadanie ${index + 1} z ${tasks.length}` : 'Podsumowanie'}>
          {tasks.map((t, i) => (
            <span key={t.id} className={'pdot' + (i === index ? ' current' : session.tasks[t.id]?.checked ? ' done' : '')} />
          ))}
          <span className="progress-text" aria-hidden>{task ? `${index + 1}/${tasks.length}` : 'Koniec'}</span>
        </div>
        <span className={'link-state' + (connected ? ' on' : '')} title="Synchronizacja z drugim oknem">
          {connected ? 'Połączono' : 'Brak drugiego okna'}
        </span>
        <nav className="nav" aria-label="Nawigacja zadań">
          <button type="button" className="round" aria-label="Poprzednie zadanie" disabled={index === 0} onClick={() => go(index - 1)}>
            <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg>
          </button>
          <button
            type="button"
            className="round"
            aria-label={index === tasks.length - 1 ? 'Podsumowanie' : 'Następne zadanie'}
            disabled={!task}
            onClick={() => go(index + 1)}
          >
            <svg viewBox="0 0 16 16" aria-hidden><path d="m6 3 5 5-5 5" /></svg>
          </button>
        </nav>
      </header>

      <main className="content">
        {!task || !result ? (
          <Summary tasks={tasks} session={session} onOpen={go} />
        ) : (
          <>
            <div className="work">
              {!recruiter && (
                <div className="task-head">
                  <h2>{task.title}</h2>
                  <p className="muted">{task.summary}</p>
                </div>
              )}
              <CodeSheet
                key={task.id}
                task={task}
                selected={state.selected}
                checked={state.checked}
                reveal={recruiter}
                hints={hints}
                focus={hover === null ? [] : task.bugs[hover]?.lines}
                onToggle={recruiter ? undefined : toggle}
              />
              {!recruiter && (
                <div className="actions">
                  <button
                    type="button"
                    className="btn"
                    disabled={!state.checked && !state.selected.length && !hintsShown.length}
                    onClick={() => setTaskState(task.id, () => null)}
                  >
                    Resetuj zadanie
                  </button>
                  {state.checked ? (
                    <p className="counter" aria-live="polite">
                      <strong>{result.found.length}/{task.bugs.length} znalezione</strong>
                      {result.hinted.length > 0 && <span className="muted">, {result.hinted.length} z podpowiedzią</span>}
                      {result.falseAlarms.length > 0 && <span className="muted"> · fałszywe alarmy: {result.falseAlarms.length}</span>}
                    </p>
                  ) : (
                    <button type="button" className="btn primary" onClick={() => setTaskState(task.id, st => ({ ...st, checked: true }))}>
                      Sprawdź
                    </button>
                  )}
                </div>
              )}
              {!recruiter && state.checked && (
                <ol className="results">
                  {task.bugs.map((b, i) => (
                    <li key={i} className={result.found.includes(i) ? 'is-hit' : 'is-miss'} style={{ '--i': i } as CSSProperties}>
                      <span className="dot" />
                      <div>
                        <div className="bug-meta">
                          <span>{b.lines.length > 1 ? 'Linie' : 'Linia'} {b.lines.join(', ')}</span>
                          <span className="chip">{b.category}</span>
                          <span className="bug-state">{result.found.includes(i) ? 'Znaleziony' : 'Pominięty'}</span>
                        </div>
                        <p className="bug-desc">{b.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
            {recruiter && <BugPanel task={task} selected={state.selected} checked={state.checked} hints={hints} hintsShown={hintsShown} onHint={onHint} onHover={setHover} />}
          </>
        )}
      </main>
    </div>
  );
}
