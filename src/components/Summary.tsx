import { report } from '../score';
import type { Session, Task } from '../types';

const line = (found: number, total: number, hinted: number, others: number) =>
  `wskazane ${found}/${total}, z podpowiedzią ${hinted}, inne uwagi ${others}`;

/** Raport końcowy — tylko okno rekrutera. */
export function Summary({ tasks, session }: { tasks: Task[]; session: Session }) {
  const results = report(tasks, session);
  type R = NonNullable<(typeof results)[number]>;
  const sum = (f: (r: R, t: Task) => number) => results.reduce((acc, r, i) => acc + (r ? f(r, tasks[i]) : 0), 0);

  return (
    <div className="sheet summary">
      <div className="summary-head">
        <h2>Raport</h2>
        <p className="muted">
          {results.some(Boolean)
            ? 'Razem: ' + line(sum(r => r.found.length), sum((_, t) => t.bugs.length), sum(r => r.hinted.length), sum(r => r.others.length))
            : 'Żadne zadanie nie zostało omówione.'}
        </p>
      </div>
      <ol>
        {tasks.map((t, i) => {
          const r = results[i];
          return (
            <li key={t.id} className="summary-row">
              <span className="summary-title">{i + 1}. {t.title}</span>
              <span className="muted">{t.id}</span>
              <span className="summary-score">
                {r ? line(r.found.length, t.bugs.length, r.hinted.length, r.others.length) : 'nie omówione'}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="summary-foot">
        <a className="btn" href="#/">Nowy zestaw</a>
      </div>
    </div>
  );
}
