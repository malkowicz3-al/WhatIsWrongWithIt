import { useCallback, useEffect, useRef, useState } from 'react';
import type { Session } from './types';

type Msg = { type: 'hello' } | { type: 'state'; session: Session };

const EMPTY: Session = { index: 0, visited: 0, rev: 0, by: '', tasks: {} };
// Id tego okna: rozstrzyga remis rev tak samo w obu oknach. Math.random, bo randomUUID wymaga HTTPS/localhost.
const WINDOW_ID = Math.random().toString(36).slice(2);

// shortcut: akcja w świeżym oknie przed odpowiedzią na hello (rev 1) przegrywa ze stanem o wyższym rev; jeśli to przeszkadza — blokada UI do odpowiedzi.
export function merge(local: Session, incoming: Session): Session {
  const base = incoming.rev > local.rev || (incoming.rev === local.rev && incoming.by > local.by) ? incoming : local;
  // Zakończenie nie może zostać cofnięte przez spóźniony stan drugiego okna.
  return (local.ended || incoming.ended) && !base.ended ? { ...base, ended: true } : base;
}

export function useSession(key: string) {
  const [session, setSession] = useState(EMPTY);
  const [connected, setConnected] = useState(false);
  const ref = useRef(EMPTY);
  const ch = useRef<BroadcastChannel | null>(null);

  useEffect(() => {
    const c = new BroadcastChannel('wiwwi:' + key);
    ch.current = c;
    ref.current = EMPTY;
    setSession(EMPTY);
    setConnected(false);
    c.onmessage = (e: MessageEvent<Msg>) => {
      setConnected(true);
      if (e.data.type === 'hello') c.postMessage({ type: 'state', session: ref.current } satisfies Msg);
      else {
        ref.current = merge(ref.current, e.data.session);
        setSession(ref.current);
      }
    };
    c.postMessage({ type: 'hello' } satisfies Msg);
    return () => c.close();
  }, [key]);

  // Wysyłka tutaj, nie w updaterze setState ani w efekcie na session: StrictMode i pętla echa.
  const update = useCallback((fn: (s: Session) => Session) => {
    const next = { ...fn(ref.current), rev: ref.current.rev + 1, by: WINDOW_ID };
    ref.current = next;
    setSession(next);
    ch.current?.postMessage({ type: 'state', session: next } satisfies Msg);
  }, []);

  return [session, update, connected] as const;
}
