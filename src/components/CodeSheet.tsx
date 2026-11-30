import type { CSSProperties } from 'react';
import { Highlight, type PrismTheme } from 'prism-react-renderer';
import { hintArea, score } from '../score';
import { LANGUAGES, type Task } from '../types';

// Stonowany jasny theme: kolory składni nie konkurują z markerami stanu (niebieski, zielony, czerwony, pomarańczowy).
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
  checked: boolean;
  reveal?: boolean; // widok rekrutera: linie błędów widoczne przed sprawdzeniem
  focus?: number[];
  hints?: number[];
  onToggle?: (line: number) => void;
}

export function CodeSheet({ task, selected, checked, reveal, focus = [], hints = [], onToggle }: Props) {
  const { found, missed, falseAlarms } = score(task.bugs, selected);
  const linesOf = (idx: number[]) => new Set(idx.flatMap(i => task.bugs[i].lines));
  const hit = linesOf(found);
  const miss = linesOf(missed);
  // Po sprawdzeniu wyniki mają pierwszeństwo przed podpowiedziami.
  const area = checked ? new Set<number>() : hintArea(task.bugs, hints, task.code.split('\n').length);
  const toggle = checked ? undefined : onToggle;
  const interactive = !!toggle;
  let seq = 0;

  return (
    <div className="sheet">
      <Highlight theme={theme} code={task.code} language={LANGUAGES[task.language].prism}>
        {({ tokens, getTokenProps }) => (
          <div className="code">
            {tokens.map((tokenLine, i) => {
              const n = i + 1;
              const state = checked
                ? hit.has(n) ? 'hit' : miss.has(n) ? 'miss' : falseAlarms.includes(n) ? 'false' : ''
                : selected.includes(n) ? 'sel' : '';
              const cls = ['line', state && 'is-' + state, reveal && !checked && (hit.has(n) || miss.has(n)) && 'is-bug',
                area.has(n) && 'is-hint', focus.includes(n) && 'is-focus', interactive && 'clickable'].filter(Boolean).join(' ');
              const style = checked && state ? ({ '--i': seq++ } as CSSProperties) : undefined;
              const gutter = (
                <>
                  <span className="num">{n}</span>
                  <span className="dot-slot">{state && <span className="dot" />}</span>
                </>
              );
              return (
                <div key={i} className={cls} style={style} onClick={toggle && (() => toggle(n))}>
                  {interactive ? (
                    <button type="button" className="gutter" aria-pressed={state === 'sel'} aria-label={`Linia ${n}`}>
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
