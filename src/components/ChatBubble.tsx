import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, MessageCircle, RotateCcw, X } from 'lucide-react';
import { respondLocally } from '@/lib/localAgent';
import { scrollToId } from '@/lib/site';

/* The help chat in the corner. Answers come from lib/localAgent.ts, inside the
   browser. Closing keeps the conversation; leaving the page forgets it. */

interface Message {
  id: number;
  who: 'you' | 'ryzn';
  text: string;
  navigate?: string | null;
}

const QUESTIONS = [
  'What does RYZN do?',
  'How much does it cost?',
  'Does it work with Apple Watch?',
  'How does food logging work?',
  'What are RYZN Tags?',
  'How do I cancel?',
];

const PLACES: Record<string, string> = {
  features: 'Show me the app',
  pricing: 'See the prices',
  'ryzn-tag': 'See how tags work',
  exercises: 'See the exercises',
  validation: 'Read how it works',
  privacy: 'Open the privacy page',
  feedback: 'Open the feedback page',
};
const SECTIONS = ['features', 'pricing', 'ryzn-tag'];

const ICON_BUTTON =
  'grid h-11 w-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground';

const ChatBubble = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    // Show the newest question at the top, with its answer under it.
    const list = listRef.current;
    const asked = list?.querySelectorAll<HTMLElement>('[data-you]');
    list?.scrollTo({ top: asked?.length ? asked[asked.length - 1].offsetTop - list.offsetTop - 4 : 0 });
  }, [messages]);

  useEffect(() => {
    if (open) {
      // On a phone, focusing would throw the keyboard over the questions.
      if (window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus();
    } else if (wasOpen.current) openerRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q) return;
    const reply = respondLocally(q);
    setMessages((m) => [
      ...m,
      { id: m.length, who: 'you', text: q },
      { id: m.length + 1, who: 'ryzn', text: reply.text, navigate: reply.navigate },
    ]);
    setInput('');
  };

  const go = (place: string) => {
    setOpen(false);
    if (SECTIONS.includes(place)) {
      if (pathname === '/') scrollToId(place);
      else navigate(`/#${place}`);
    } else navigate(`/${place}`);
  };

  if (!open) {
    return (
      <button
        ref={openerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Ask a question"
        className="rise fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-primary text-white shadow-lg shadow-black/30 transition-transform hover:scale-105 active:scale-95"
      >
        <MessageCircle size={24} aria-hidden />
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label="Ask about RYZN"
      data-lenis-prevent
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      className="rise fixed inset-x-3 bottom-3 z-50 flex h-[min(600px,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-[28px] bg-secondary shadow-2xl shadow-black/50 sm:left-auto sm:right-5 sm:bottom-5 sm:w-[390px]"
    >
      <header className="flex items-center justify-between py-3 pl-5 pr-2">
        <h2 className="text-lg font-semibold">Ask about RYZN</h2>
        <div className="flex">
          {messages.length > 0 && (
            <button type="button" onClick={() => setMessages([])} aria-label="Start again" className={ICON_BUTTON}>
              <RotateCcw size={18} aria-hidden />
            </button>
          )}
          <button type="button" onClick={() => setOpen(false)} aria-label="Close" className={ICON_BUTTON}>
            <X size={20} aria-hidden />
          </button>
        </div>
      </header>

      <div ref={listRef} className="flex-1 overflow-y-auto overscroll-contain px-5 pb-4">
        <div role="log" aria-live="polite" className="space-y-4">
          {messages.map((m) =>
            m.who === 'you' ? (
              <p key={m.id} data-you className="ml-auto w-fit max-w-[85%] rounded-[20px] bg-primary px-4 py-2.5 leading-relaxed text-white">
                {m.text}
              </p>
            ) : (
              <div key={m.id} className="max-w-[92%]">
                <p className="leading-relaxed">{m.text}</p>
                {m.navigate && (
                  <button type="button" onClick={() => go(m.navigate!)} className="text-link mt-1 min-h-[44px]">
                    {PLACES[m.navigate] ?? 'Take me there'}
                  </button>
                )}
              </div>
            ),
          )}
        </div>
        <ul className={`rows ${messages.length ? 'mt-6 border-t' : ''}`}>
          {QUESTIONS.filter((q) => !messages.some((m) => m.text === q)).map((q) => (
            <li key={q}>
              <button
                type="button"
                onClick={() => ask(q)}
                className="min-h-[48px] w-full text-left text-muted-foreground transition-colors hover:text-foreground"
              >
                {q}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="flex items-center gap-2 p-3"
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Your question"
          placeholder="Your question"
          maxLength={300}
          className="field min-h-[46px] flex-1 !rounded-full !bg-muted"
        />
        <button
          type="submit"
          aria-label="Send"
          disabled={!input.trim()}
          className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-primary text-white disabled:bg-muted disabled:text-muted-foreground"
        >
          <ArrowUp size={20} aria-hidden />
        </button>
      </form>
    </section>
  );
};

export default ChatBubble;
