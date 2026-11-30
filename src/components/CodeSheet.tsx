import { Highlight, type PrismTheme } from 'prism-react-renderer';
import { hintArea } from '../score';
import { LANGUAGES, type Task } from '../types';

// Stonowany jasny theme: kolory składni nie konkurują z markerami (niebieski zaznaczenia, czerwony błędów, żółty podpowiedzi).
const theme: PrismTheme = {
  plain: { color: 'var(--ink)', backgroundColor: 'transparent' },
  styles: [
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: 'var(--muted)', fontStyle: 'italic' } },
    { types: ['keyword', 'boolean', 'null', 'nil', 'important', 'tag'], style: { color: 'var(--syn-keyword)' } },
    { types: ['string', 'char', 'template-string', 'attr-value', 'regex'], style: { color: 'var(--syn-string)' } },
    { types: ['number', 'constant'], style: { color: 'var(--syn-number)' } },
    { types: ['function', 'function-variable'], style: { color: 'var(--syn-function)' } },
    { types: ['class-name', 'builtin', 'annotation', 'attr-name', 'decorator'], style: { color: 'var(--syn-type)' } },
    { types: ['punctuation', 'operator'], style: { color: 'var(--syn-punct)' } },
  ],
};

interface Props {
  task: Task;
  selected: number[];
  reveal?: boolean; // widok rekrutera: linie błędów podświetlone
  focus?: number[];
  hints?: number[];
  onToggle?: (line: number) => void;
}

export function CodeSheet({ task, selected, reveal, focus = [], hints = [], onToggle }: Props) {
  const bugLines = new Set(task.bugs.flatMap(b => b.lines));
  const area = hintArea(task.bugs, hints, task.code.split('\n').length);

  return (
    <div className="sheet">
      <Highlight theme={theme} code={task.code} language={LANGUAGES[task.language].prism}>
        {({ tokens, getTokenProps }) => (
          <div className="code">
            {tokens.map((tokenLine, i) => {
              const n = i + 1;
              const sel = selected.includes(n);
              const cls = ['line', sel && 'is-sel', reveal && bugLines.has(n) && 'is-bug',
                area.has(n) && 'is-hint', focus.includes(n) && 'is-focus', onToggle && 'clickable'].filter(Boolean).join(' ');
              const gutter = (
                <>
                  <span className="num">{n}</span>
                  <span className="dot-slot">{sel && <span className="dot" />}</span>
                </>
              );
              return (
                <div key={i} className={cls} onClick={onToggle && (() => onToggle(n))}>
                  {onToggle ? (
                    <button type="button" className="gutter" aria-pressed={sel} aria-label={`Linia ${n}`}>
                      {gutter}
                    </button>
                  ) : (
                    <span className="gutter">{gutter}</span>
                  )}
                  <span className="src">
                    {tokenLine.map((token, k) => <span key={k} {...getTokenProps({ token })} />)}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </Highlight>
    </div>
  );
}
