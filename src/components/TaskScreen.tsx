import { useEffect, useState } from 'react';
import { toggleHint } from '../score';
import { useSession } from '../session';
import type { Task, TaskState } from '../types';
import { BugPanel } from './BugPanel';
import { CodeSheet } from './CodeSheet';
import { Summary } from './Summary';

const NONE: TaskState = { selected: [] };

interface Props {
  role: 'candidate' | 'recruiter';
  setKey: string;
  channel: string;
  tasks: Task[];
}

export function TaskScreen({ role, setKey, channel, tasks }: Props) {
  const [session, update, connected] = useSession(channel);
  const [hover, setHover] = useState<number | null>(null);
  const recruiter = role === 'recruiter';
  const ended = !!session.ended;
  const index = Math.min(session.index, tasks.length);
  const task = ended ? undefined : (tasks[index] as Task | undefined);
  const state = (task && session.tasks[task.id]) || NONE;
  const hints = state.hints ?? [];
  const hintsShown = state.hintsShown ?? [];

  useEffect(() => {
    // Tytuł okna widać przy wyborze okna do udostępnienia.
    document.title = recruiter ? 'Widok rekrutera · WhatIsWrongWithIt' : 'WhatIsWrongWithIt';
  }, [recruiter]);

  const go = (i: number) => {
    setHover(null);
    update(s => ({ ...s, index: i, visited: Math.max(s.visited, i) }));
  };
  const setTaskState = (id: string, fn: (st: TaskState) => TaskState) =>
    update(s => ({ ...s, tasks: { ...s.tasks, [id]: fn(s.tasks[id] ?? NONE) } }));
  const toggle = (line: number) =>
    task &&
    setTaskState(task.id, st => ({ ...st, selected: st.selected.includes(line) ? st.selected.filter(l => l !== line) : [...st.selected, line] }));
  const onHint = (bug: number) => task && setTaskState(task.id, st => toggleHint(st, bug));
  const end = () => {
    if (confirm('Zakończyć rozmowę? Kandydat zobaczy ekran końcowy, a nawigacja zostanie zablokowana.')) update(s => ({ ...s, ended: true }));
  };

  return (
    <div className={'screen ' + role}>
      <header className="bar">
        {recruiter && <span className="role-badge">Widok rekrutera</span>}
        <div className="bar-title">
          <strong>{task ? task.title : recruiter ? 'Raport' : 'Koniec'}</strong>
          <span className="bar-key">{setKey}</span>
        </div>
        <div className="progress" role="img" aria-label={task ? `Zadanie ${index + 1} z ${tasks.length}` : 'Koniec zestawu'}>
          {tasks.map((t, i) => (
            <span key={t.id} className={'pdot' + (task && i === index ? ' current' : i <= session.visited ? ' done' : '')} />
          ))}
          <span className="progress-text" aria-hidden>{task ? `${index + 1}/${tasks.length}` : 'Koniec'}</span>
        </div>
        <span className={'link-state' + (connected ? ' on' : '')} title="Synchronizacja z drugim oknem">
          {connected ? 'Połączono' : 'Brak drugiego okna'}
        </span>
        <nav className="nav" aria-label="Nawigacja zadań">
          <button type="button" className="round" aria-label="Poprzednie zadanie" disabled={ended || index === 0} onClick={() => go(index - 1)}>
            <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg>
          </button>
          <button
            type="button"
            className="round"
            aria-label={index === tasks.length - 1 ? 'Koniec zestawu' : 'Następne zadanie'}
            disabled={!task}
            onClick={() => go(index + 1)}
          >
            <svg viewBox="0 0 16 16" aria-hidden><path d="m6 3 5 5-5 5" /></svg>
          </button>
        </nav>
        {recruiter && !ended && (
          <button type="button" className="btn" onClick={end}>Zakończ</button>
        )}
      </header>

      <main className="content">
        {!task ? (
          recruiter ? (
            <Summary tasks={tasks} session={session} />
          ) : (
            <div className="sheet summary">
              <div className="summary-head">
                <h2>Dziękujemy, to wszystkie zadania</h2>
              </div>
            </div>
          )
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
                    disabled={!state.selected.length}
                    onClick={() => setTaskState(task.id, st => ({ ...st, selected: [] }))}
                  >
                    Wyczyść zaznaczenia
                  </button>
                </div>
              )}
            </div>
            {recruiter && <BugPanel task={task} selected={state.selected} hints={hints} hintsShown={hintsShown} onHint={onHint} onHover={setHover} />}
          </>
        )}
      </main>
    </div>
  );
}
