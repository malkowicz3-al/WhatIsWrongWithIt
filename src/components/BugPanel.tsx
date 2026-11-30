import { score } from '../score';
import type { Task } from '../types';

interface Props {
  task: Task;
  selected: number[];
  checked: boolean;
  hints: number[];
  hintsShown: number[];
  onHint: (bug: number) => void;
  onHover: (bug: number | null) => void;
}

export function BugPanel({ task, selected, checked, hints, hintsShown, onHint, onHover }: Props) {
  const { found, falseAlarms, hinted } = score(task.bugs, selected, hintsShown);
  const status = checked
    ? `Sprawdzone: ${found.length}/${task.bugs.length} znalezione` + (hinted.length ? `, ${hinted.length} z podpowiedzią` : '') + (falseAlarms.length ? `, fałszywe alarmy: ${falseAlarms.length}` : '')
    : selected.length
      ? `Zaznaczone linie: ${[...selected].sort((a, b) => a - b).join(', ')}`
      : 'Kandydat nic jeszcze nie zaznaczył.';

  return (
    <aside className="panel" aria-label="Błędy w zadaniu">
      <p className="panel-summary">{task.summary}</p>
      <p className="muted panel-status" aria-live="polite">{status}</p>
      <ol className="bugs">
        {task.bugs.map((b, i) => {
          const state = checked ? (found.includes(i) ? 'hit' : 'miss') : found.includes(i) ? 'sel' : '';
          return (
            <li
              key={i}
              className={'bug' + (state ? ' is-' + state : '')}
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
                {state && <span className="bug-state">{state === 'hit' ? 'Znaleziony' : state === 'miss' ? 'Pominięty' : 'Wskazany'}</span>}
              </div>
              <p className="bug-hint">{b.hint}</p>
              <p className="bug-desc">{b.description}</p>
              {!checked && (
                <button type="button" className="btn small" aria-pressed={hints.includes(i)} onClick={() => onHint(i)}>
                  {hints.includes(i) ? 'Ukryj podpowiedź' : 'Podpowiedz'}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
