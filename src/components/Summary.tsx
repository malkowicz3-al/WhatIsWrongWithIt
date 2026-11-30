import { score } from '../score';
import type { Session, Task } from '../types';

interface Props {
  tasks: Task[];
  session: Session;
  onOpen: (index: number) => void;
}

export function Summary({ tasks, session, onOpen }: Props) {
  const results = tasks.map(t => {
    const st = session.tasks[t.id];
    return st?.checked ? score(t.bugs, st.selected, st.hintsShown) : null;
  });
  const found = results.reduce((sum, r) => sum + (r?.found.length ?? 0), 0);
  const hinted = results.reduce((sum, r) => sum + (r?.hinted.length ?? 0), 0);
  const total = tasks.reduce((sum, t, i) => sum + (results[i] ? t.bugs.length : 0), 0);

  return (
    <div className="sheet summary">
      <div className="summary-head">
        <h2>Podsumowanie</h2>
        <p className="muted">{total ? `Razem ${found}/${total} znalezione` + (hinted ? `, ${hinted} z podpowiedzią` : '') : 'Żadne zadanie nie zostało sprawdzone.'}</p>
      </div>
      <ol>
        {tasks.map((t, i) => {
          const r = results[i];
          return (
            <li key={t.id}>
              <button type="button" className="summary-row" onClick={() => onOpen(i)}>
                <span className="summary-title">{i + 1}. {t.title}</span>
                <span className="muted">{t.id}</span>
                <span className="summary-score">
                  {r
                    ? `${r.found.length}/${t.bugs.length} znalezione` + (r.hinted.length ? `, ${r.hinted.length} z podpowiedzią` : '') + (r.falseAlarms.length ? ` · fałszywe alarmy: ${r.falseAlarms.length}` : '')
                    : 'Nie sprawdzone'}
                </span>
              </button>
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
