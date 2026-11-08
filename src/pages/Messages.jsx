import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { conversations as seed } from '../data/conversations';
import { initials } from '../utils/format';

/** Static chat UI over sample conversations. New messages are kept in local state only. */
export default function Messages() {
  const [convos, setConvos] = useState(seed);
  const [activeId, setActiveId] = useState(null); // null = list view on mobile
  const [draft, setDraft] = useState('');
  const endRef = useRef(null);

  const active = convos.find((c) => c.id === (activeId ?? convos[0].id));
  const desktopActiveId = active.id;

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [desktopActiveId, active.messages.length]);

  const open = (id) => {
    setActiveId(id);
    setConvos((cs) => cs.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  };

  const send = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setConvos((cs) =>
      cs.map((c) =>
        c.id === desktopActiveId
          ? { ...c, messages: [...c.messages, { id: c.messages.length + 1, from: 'me', text, time: 'Just now' }] }
          : c
      )
    );
    setDraft('');
  };

  const lastOf = (c) => c.messages[c.messages.length - 1];

  return (
    <div className="container-page py-8">
      <h1 className="mb-6 text-3xl font-extrabold">Messages</h1>

      <div className="card grid h-[calc(100vh-14rem)] min-h-[34rem] overflow-hidden md:grid-cols-[20rem_1fr]">
        <aside className={`${activeId ? 'hidden md:flex' : 'flex'} flex-col border-r border-ink-100`} aria-label="Conversations">
          <div className="border-b border-ink-100 px-5 py-4 text-sm font-bold">Conversations</div>
          <ul className="flex-1 overflow-y-auto">
            {convos.map((c) => (
              <li key={c.id}>
                <button
                  onClick={() => open(c.id)}
                  aria-current={c.id === desktopActiveId ? 'true' : undefined}
                  className={`flex w-full items-center gap-3 px-5 py-4 text-left transition hover:bg-ink-50 ${c.id === desktopActiveId ? 'md:bg-ink-50' : ''}`}
                >
                  <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink-900 text-sm font-bold text-white">
                    {initials(c.name)}
                    {c.online && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-bold text-ink-900">{c.name}</span>
                      <span className="shrink-0 text-xs text-ink-400">{lastOf(c).time}</span>
                    </span>
                    <span className="block truncate text-xs text-ink-500">{c.listingTitle}</span>
                    <span className="flex items-center justify-between gap-2">
                      <span className={`truncate text-sm ${c.unread ? 'font-semibold text-ink-900' : 'text-ink-500'}`}>{lastOf(c).text}</span>
                      {c.unread > 0 && <span className="grid h-5 min-w-[20px] shrink-0 place-items-center rounded-full bg-brand-600 px-1.5 text-[11px] font-bold text-white">{c.unread}</span>}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <section className={`${activeId ? 'flex' : 'hidden md:flex'} min-h-0 flex-col`} aria-label={`Chat with ${active.name}`}>
          <header className="flex items-center gap-3 border-b border-ink-100 px-4 py-3 sm:px-5">
            <button onClick={() => setActiveId(null)} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-ink-100 md:hidden" aria-label="Back to conversations">
              <ArrowLeft size={20} />
            </button>
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink-900 text-sm font-bold text-white">{initials(active.name)}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold text-ink-900">{active.name}</p>
              <p className="text-xs text-ink-500">{active.online ? 'Online now' : 'Offline'}</p>
            </div>
            <Link to={`/listing/${active.listingId}`} className="btn-outline hidden px-4 py-2 sm:inline-flex">View listing</Link>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-ink-50/60 px-4 py-5 sm:px-6">
            <p className="mx-auto w-fit rounded-full bg-white px-3 py-1 text-xs text-ink-500 shadow-sm">About: {active.listingTitle}</p>
            {active.messages.map((m) => (
              <div key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm shadow-sm sm:max-w-[65%] ${m.from === 'me' ? 'rounded-br-md bg-ink-900 text-white' : 'rounded-bl-md bg-white text-ink-800'}`}>
                  <p className="leading-relaxed">{m.text}</p>
                  <p className={`mt-1 text-right text-[10px] ${m.from === 'me' ? 'text-ink-400' : 'text-ink-400'}`}>{m.time}</p>
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form onSubmit={send} className="flex items-center gap-3 border-t border-ink-100 p-3 sm:p-4">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a message…"
              aria-label="Message"
              className="input flex-1"
            />
            <button type="submit" disabled={!draft.trim()} className="btn-primary h-11 w-11 shrink-0 p-0" aria-label="Send message">
              <Send size={18} />
            </button>
          </form>
        </section>
      </div>
      <p className="mt-3 text-center text-xs text-ink-400">Sample conversations. Real-time messaging arrives in a later stage.</p>
    </div>
  );
}
