"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";

import Markdown from "@/components/Markdown";
import { errorText, readEvents } from "@/lib/api";

import "./chat.css";

/** Buttons carrying this message open an empty box; others pre-fill what they were about. */
const GENERAL = "Hello Aurora Hills, I'd like to hear about your developments.";
const STORE = "ah_chat";

const TOPICS = [
  { label: "Developments", text: "Which developments are selling now?" },
  { label: "Prices", text: "What do your homes cost?" },
  { label: "Buying", text: "How does buying work?" },
  { label: "Documents", text: "What title documents do the homes have?" },
  { label: "Visits", text: "Can I visit, or take a video tour?" },
  { label: "Payment plan", text: "Is there a payment plan?" },
];

type Line = { role: "user" | "assistant"; content: string };
type Saved = { threadId?: string; lines: Line[] };

/** The site loads a new document for each page, so the conversation is kept per tab. */
function load(): Saved {
  try {
    return JSON.parse(sessionStorage.getItem(STORE) ?? "") as Saved;
  } catch {
    return { lines: [] };
  }
}

function remember(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value);
  } catch {}
}

function Smile() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M13 26c5 9 17 9 22 0" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export default function ChatPopup() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [full, setFull] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const thread = useRef<string | undefined>(undefined);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  function show(from: HTMLElement | null, draft?: string) {
    opener.current = from;
    if (!lines.length) {
      const saved = load();
      thread.current = saved.threadId;
      setLines(saved.lines);
    }
    if (draft && draft !== GENERAL) setMessage(draft);
    setTeaser(false);
    setOpen(true);
    remember("ah_chat_seen", "1");
  }

  function close() {
    setOpen(false);
    // After the launcher is visible again, so focus can return to it.
    requestAnimationFrame(() => opener.current?.focus());
  }

  // Any element with data-chat on the page opens the popup. No dependency list: `show` reads state.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element).closest<HTMLElement>("[data-chat]");
      if (!link) return;
      event.preventDefault();
      show(link, link.dataset.chat);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  });

  // One nudge per visit.
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        if (!sessionStorage.getItem("ah_chat_seen")) setTeaser(true);
      } catch {}
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Not on touch screens, where focusing would raise the keyboard over the topics.
    if (open && matchMedia("(pointer: fine)").matches) input.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [lines, open, full]);

  // The page behind a full view must not scroll.
  useEffect(() => {
    if (!open || !full) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, full]);

  async function ask(text: string) {
    if (!text || busy) return;
    const before: Line[] = [...lines, { role: "user", content: text }];
    let answer = "";
    const draw = () => setLines([...before, { role: "assistant", content: answer }]);
    setMessage("");
    setBusy(true);
    draw();
    try {
      const response = await fetch("/api/site-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, thread_id: thread.current }),
      });
      if (!response.ok || !response.body) {
        if (response.status === 404) thread.current = undefined; // gone: the next message starts afresh
        answer = response.status === 404 ? "That conversation expired. Please send it again." : await errorText(response);
      } else {
        for await (const { event, data } of readEvents(response.body)) {
          if (event === "thread") thread.current = String(data.thread_id);
          else if (event === "token") answer += String(data.text);
          else if (event === "error") answer += `\n\n${String(data.message)}`;
          draw();
        }
      }
    } catch {
      answer += "\n\nThe connection dropped. Please try again.";
    }
    draw();
    setBusy(false);
    const saved: Saved = { threadId: thread.current, lines: [...before, { role: "assistant", content: answer }] };
    remember(STORE, JSON.stringify(saved));
  }

  function send(event: FormEvent) {
    event.preventDefault();
    void ask(message.trim());
  }

  function onEnter(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }

  function restart() {
    thread.current = undefined;
    setLines([]);
    remember(STORE, JSON.stringify({ lines: [] }));
    input.current?.focus();
  }

  function dismissTeaser() {
    setTeaser(false);
    remember("ah_chat_seen", "1");
  }

  if (!open) {
    return (
      <div className="chat-dock">
        {teaser && (
          <div className="chat-teaser">
            <button type="button" className="chat-teaser-body" onClick={(e) => show(e.currentTarget)}>
              <strong>Need help?</strong>
              <span>Ask our assistant.</span>
            </button>
            <button type="button" className="chat-x" aria-label="Dismiss" onClick={dismissTeaser}>
              ×
            </button>
          </div>
        )}
        <button
          type="button"
          className="chat-launch"
          aria-label="Chat with us"
          // Focus returns here: the button is re-created when the popup closes.
          ref={(node) => {
            if (node && opener.current?.classList.contains("chat-launch")) opener.current = node;
          }}
          onClick={(e) => show(e.currentTarget)}
        >
          <Smile />
        </button>
      </div>
    );
  }

  return (
    <section
      className={full ? "chat-panel chat-full" : "chat-panel"}
      role="dialog"
      aria-labelledby="chat-title"
      // Escape leaves the full view first, then closes.
      onKeyDown={(e) => e.key === "Escape" && (full ? setFull(false) : close())}
    >
      <div className="chat-head">
        <button
          type="button"
          className="chat-size"
          aria-label={full ? "Shrink chat" : "Expand chat to full screen"}
          title={full ? "Shrink" : "Expand"}
          onClick={() => setFull(!full)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={full ? "M4 14h6v6M20 10h-6V4M10 14l-7 7M14 10l7-7" : "M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"} />
          </svg>
        </button>
        <button type="button" className="chat-x" aria-label="Close chat" onClick={close}>
          ×
        </button>
        <div className="chat-hello">
          <span className="chat-face">
            <Smile />
          </span>
          <h2 id="chat-title">Hello,</h2>
        </div>
        <p>Ask our AI assistant about Aurora Hills homes.</p>
        {lines.length > 0 && (
          <button type="button" className="chat-new" onClick={restart} disabled={busy}>
            New chat
          </button>
        )}
      </div>

      <div className="chat-log" ref={log} aria-live="polite">
        {lines.length === 0 && (
          <div className="chat-topics" role="group" aria-label="Topics">
            {TOPICS.map((t) => (
              <button type="button" key={t.label} onClick={() => void ask(t.text)}>
                {t.label}
              </button>
            ))}
          </div>
        )}
        {lines.map((line, i) => (
          <div key={i} className={`chat-line chat-${line.role}`}>
            {line.role === "user" ? line.content : line.content ? <Markdown>{line.content}</Markdown> : "Typing…"}
          </div>
        ))}
      </div>

      <form className="chat-form" onSubmit={send}>
        <div className="chat-compose">
          <textarea
            ref={input}
            rows={1}
            maxLength={1000}
            aria-label="Your message"
            placeholder="What can we help you with?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={onEnter}
          />
          <button type="submit" className="chat-send" aria-label="Send" disabled={busy || !message.trim()}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path fill="currentColor" d="M3 20.5 22 12 3 3.5v6.6L15 12 3 13.9z" />
            </svg>
          </button>
        </div>
        <p className="chat-note">AI answers can be wrong. Confirm prices and availability with our team.</p>
      </form>
    </section>
  );
}
