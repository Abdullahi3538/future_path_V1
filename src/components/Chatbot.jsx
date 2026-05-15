import { useEffect, useRef, useState } from 'react';
import { useLang } from '../context/LanguageContext';
import { sendChatMessage, hasOpenAIKey } from '../services/chatbot';

function renderMarkdownLight(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-brand-blue">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={i}
          href={linkMatch[2]}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-brand-blue underline decoration-brand-gold/60 hover:text-brand-gold"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return part.split('\n').map((line, j, arr) => (
      <span key={`${i}-${j}`}>
        {line}
        {j < arr.length - 1 && <br />}
      </span>
    ));
  });
}

function MessageBubble({ role, content }) {
  const isUser = role === 'user';
  return (
    <div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}
    >
      <div
        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm ${
          isUser
            ? 'rounded-br-md bg-brand-blue text-white'
            : 'rounded-bl-md border border-brand-border bg-white text-neutral-800'
        }`}
      >
        {!isUser && (
          <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-brand-gold">
            FuturePath AI
          </span>
        )}
        {isUser ? content : renderMarkdownLight(content)}
      </div>
    </div>
  );
}

export default function Chatbot() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [messages, setMessages] = useState([]);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  const usingAI = hasOpenAIKey();

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([
        {
          role: 'assistant',
          content: t.chatWelcome,
        },
      ]);
    }
  }, [open, lang, t.chatWelcome, messages.length]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const historyForApi = messages
    .filter((m) => m.role === 'user' || m.role === 'assistant')
    .map((m) => ({ role: m.role, content: m.content }));

  const handleSend = async (text) => {
    const trimmed = (text ?? input).trim();
    if (!trimmed || loading) return;

    setInput('');
    setError(null);
    setMessages((prev) => [...prev, { role: 'user', content: trimmed }]);
    setLoading(true);

    try {
      const { text: reply } = await sendChatMessage(trimmed, historyForApi, lang);
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      setError(err.message || t.chatError);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: t.chatErrorFallback,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{ role: 'assistant', content: t.chatWelcome }]);
    setError(null);
  };

  return (
    <>
      {open && (
        <div
          className="fixed bottom-24 right-4 z-[110] flex w-[min(100vw-2rem,380px)] flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-cream shadow-[0_20px_60px_rgba(0,34,68,0.25)] animate-fade-in-up sm:right-6"
          role="dialog"
          aria-label={t.chatTitle}
        >
          <header className="flex items-center justify-between gap-2 bg-gradient-to-r from-brand-blue to-brand-blue-dark px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-gold text-lg">
                🤖
              </span>
              <div>
                <h2 className="font-serif text-sm font-bold">{t.chatTitle}</h2>
                <p className="text-[10px] text-white/60">
                  {usingAI ? t.chatPoweredAI : t.chatPoweredLocal}
                </p>
              </div>
            </div>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={clearChat}
                title={t.chatClear}
                className="rounded-lg px-2 py-1 text-xs text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                ↺
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.chatClose}
                className="rounded-lg px-2 py-1 text-lg leading-none text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                ×
              </button>
            </div>
          </header>

          <div
            ref={listRef}
            className="flex max-h-[min(50vh,340px)] min-h-[200px] flex-col gap-3 overflow-y-auto px-3 py-4"
          >
            {messages.map((m, i) => (
              <MessageBubble key={i} role={m.role} content={m.content} />
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md border border-brand-border bg-white px-4 py-3 text-sm text-neutral-500">
                  <span className="inline-flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-gold [animation-delay:0ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-gold [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-brand-gold [animation-delay:300ms]" />
                  </span>
                </div>
              </div>
            )}
          </div>

          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-1.5 border-t border-brand-border/80 bg-white/60 px-3 py-2">
              {t.chatSuggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleSend(s)}
                  disabled={loading}
                  className="rounded-full border border-brand-border bg-white px-2.5 py-1 text-[11px] text-neutral-700 transition hover:border-brand-gold/50 hover:bg-brand-gold/10 disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {error && (
            <p className="px-3 pb-1 text-center text-[11px] text-red-600">{error}</p>
          )}

          <form
            className="flex gap-2 border-t border-brand-border bg-white p-3"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.chatPlaceholder}
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl border border-brand-border bg-brand-cream px-3 py-2.5 text-sm outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="shrink-0 rounded-xl bg-brand-gold px-4 py-2.5 text-sm font-bold text-brand-blue transition hover:bg-[#e4c76a] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t.chatSend}
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? t.chatClose : t.chatOpen}
        className={`fixed bottom-5 right-4 z-[90] flex h-14 w-14 items-center justify-center rounded-full shadow-[0_8px_28px_rgba(0,34,68,0.35)] transition hover:scale-105 active:scale-95 sm:right-6 ${
          open
            ? 'bg-neutral-700 text-white'
            : 'bg-gradient-to-br from-brand-gold to-[#e4c76a] text-brand-blue'
        }`}
      >
        <span className="text-2xl leading-none">{open ? '✕' : '💬'}</span>
      </button>
    </>
  );
}
