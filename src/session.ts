import { useCallback, useEffect, useRef, useState } from 'react';
import type { Session } from './types';

type Msg = { type: 'hello' } | { type: 'state'; session: Session };

const EMPTY: Session = { index: 0, tasks: {} };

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
        ref.current = e.data.session;
        setSession(e.data.session);
      }
    };
    c.postMessage({ type: 'hello' } satisfies Msg);
    return () => c.close();
  }, [key]);

  // Wysyłka tutaj, nie w updaterze setState ani w efekcie na session: StrictMode i pętla echa.
  const update = useCallback((fn: (s: Session) => Session) => {
    const next = fn(ref.current);
    ref.current = next;
    setSession(next);
    ch.current?.postMessage({ type: 'state', session: next } satisfies Msg);
  }, []);

  return [session, update, connected] as const;
}
