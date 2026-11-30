import { useEffect, useState } from 'react';
import { Start } from './components/Start';
import { TaskScreen } from './components/TaskScreen';
import { parseKey } from './tasks';

function useHash() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const on = () => setHash(location.hash);
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return hash;
}

function Problem({ title, text }: { title: string; text: string }) {
  return (
    <main className="center">
      <h1 className="title">{title}</h1>
      <p className="muted">{text}</p>
      <a className="btn primary" href="#/">Wróć na start</a>
    </main>
  );
}

export function App() {
  const [role, key = ''] = useHash().slice(2).split('/');
  if (!role) return <Start />;
  if (role !== 'candidate' && role !== 'recruiter') {
    return <Problem title="Nie ma takiej strony" text="Ten adres nie prowadzi do żadnego widoku." />;
  }
  const parsed = parseKey(decodeURIComponent(key));
  if ('unknown' in parsed) {
    return (
      <Problem
        title="Nieznany zestaw"
        text={parsed.unknown.length ? `Nie ma zadań o ID: ${parsed.unknown.join(', ')}.` : 'Adres nie zawiera klucza zestawu.'}
      />
    );
  }
  return <TaskScreen key={key} role={role} setKey={key} tasks={parsed.tasks} />;
}
