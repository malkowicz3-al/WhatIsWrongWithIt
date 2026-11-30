import { score } from '../score';
import type { Task } from '../types';

interface Props {
  task: Task;
  selected: number[];
  hints: number[];
  hintsShown: number[];
  onHint: (bug: number) => void;
  onHover: (bug: number | null) => void;
}

export function BugPanel({ task, selected, hints, hintsShown, onHint, onHover }: Props) {
  const { found, others } = score(task.bugs, selected, hintsShown);
  const status = !selected.length
    ? 'Kandydat nic jeszcze nie zaznaczył.'
    : others.length
      ? `Inne uwagi kandydata: ${others.length > 1 ? 'linie' : 'linia'} ${[...others].sort((a, b) => a - b).join(', ')}`
      : '';

  return (
    <aside className="panel" aria-label="Błędy w zadaniu">
      <p className="panel-summary">{task.summary}</p>
      <p className="muted panel-status" aria-live="polite">{status}</p>
      <ol className="bugs">
        {task.bugs.map((b, i) => (
          <li
            key={i}
            className={'bug' + (found.includes(i) ? ' is-sel' : '')}
            tabIndex={0}
            onMouseEnter={() => onHover(i)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(i)}
            onBlur={() => onHover(null)}
          >
            <div className="bug-meta">
              <span className="chip">{b.category}</span>
              <span>{b.lines.length > 1 ? 'Linie' : 'Linia'} {b.lines.join(', ')}</span>
              {hintsShown.includes(i) && <span className="chip hint-chip">Z podpowiedzią</span>}
              <span className="bug-state">{found.includes(i) ? 'Wskazany' : 'Niewskazany'}</span>
            </div>
            <p className="bug-hint">{b.hint}</p>
            <p className="bug-desc">{b.description}</p>
            <button type="button" className="btn small" aria-pressed={hints.includes(i)} onClick={() => onHint(i)}>
              {hints.includes(i) ? 'Ukryj podpowiedź' : 'Podpowiedz'}
            </button>
          </li>
        ))}
      </ol>
    </aside>
  );
}
