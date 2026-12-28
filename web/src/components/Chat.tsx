"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { api, errorText, readEvents } from "@/lib/api";
import type { Message, Question, Step, Thread } from "@/lib/types";

import Markdown from "./Markdown";
import QuestionCard from "./QuestionCard";

const SUGGESTIONS = ["How does buying a home work?", "What's the starting price for a home?", "Who is the CEO?"];

export default function Chat() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [threadId, setThreadId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const abort = useRef<AbortController | null>(null);
  const bottom = useRef<HTMLDivElement>(null);

  const loadThreads = useCallback(async () => {
    const response = await api("threads");
    if (response.ok) setThreads(await response.json());
    else setError(await errorText(response));
  }, []);

  useEffect(() => {
    let active = true;
    api("threads").then(async (response) => {
      if (active && response.ok) setThreads(await response.json());
    });
    return () => {
      active = false;
      abort.current?.abort();
    };
  }, []);

  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  function newChat() {
    setThreadId(null);
    setMessages([]);
    setError("");
  }

  async function open(id: string) {
    setError("");
    const response = await api(`threads/${id}`);
    if (!response.ok) return setError(await errorText(response));
    setThreadId(id);
    setMessages((await response.json()).messages);
  }

  async function remove(thread: Thread) {
    if (!window.confirm(`Delete "${thread.title}"?`)) return;
    const response = await api(`threads/${thread.id}`, { method: "DELETE" });
    if (!response.ok) return setError(await errorText(response));
    if (thread.id === threadId) newChat();
    await loadThreads();
  }

  /** Change the assistant message being streamed, which is always the last one. */
  function patch(change: (message: Message) => Message) {
    setMessages((all) => [...all.slice(0, -1), change(all[all.length - 1])]);
  }

  async function send(text: string) {
    const message = text.trim();
    if (!message || busy) return;
    setBusy(true);
    setError("");
    setInput("");
    setMessages((all) => [
      ...all,
      { role: "user", content: message },
      { role: "assistant", content: "" },
    ]);
    const controller = new AbortController();
    abort.current = controller;
    let finished = false;

    try {
      const response = await api("chat/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, thread_id: threadId }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body) throw new Error(await errorText(response));

      for await (const { event, data } of readEvents(response.body)) {
        if (event === "thread") setThreadId(data.thread_id as string);
        else if (event === "token") patch((m) => ({ ...m, content: m.content + data.text }));
        else if (event === "step") {
          const step = data as unknown as Step;
          patch((m) => ({
            ...m,
            steps: [...(m.steps ?? []).filter((s) => s.id !== step.id), step],
          }));
        } else if (event === "question") {
          patch((m) => ({ ...m, questions: data.questions as Question[] }));
        } else if (event === "error") setError(data.message as string);
        else if (event === "done") finished = true;
      }
      if (!finished) setError("The connection ended before the answer was complete.");
    } catch (caught) {
      if (!controller.signal.aborted) {
        setError(caught instanceof Error ? caught.message : "Something went wrong.");
      }
    } finally {
      setBusy(false);
      await loadThreads();
    }
  }

  return (
    <div className="flex min-h-0 flex-1">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-line md:flex">
        <button onClick={newChat} disabled={busy} className="button m-3">
          New chat
        </button>
        <ul className="flex-1 overflow-y-auto px-2 pb-2">
          {threads.map((thread) => (
            <li key={thread.id} className="group flex items-center gap-1">
              <button
                onClick={() => open(thread.id)}
                disabled={busy}
                className={`flex-1 truncate rounded-md px-2 py-1.5 text-left text-sm ${thread.id === threadId ? "bg-subtle" : "hover:bg-subtle"}`}
              >
                {thread.title}
              </button>
              <button
                onClick={() => remove(thread)}
                disabled={busy}
                aria-label={`Delete ${thread.title}`}
                className="px-1 text-muted opacity-0 group-hover:opacity-100 focus:opacity-100"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-3xl space-y-5 px-4 py-6">
            {messages.length === 0 && (
              <div className="pt-16 text-center">
                <h1 className="text-2xl font-semibold">Aurora Hills assistant</h1>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="rounded-full border border-line px-3 py-1.5 text-sm hover:bg-subtle"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end">
                  <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl bg-subtle px-4 py-2">
                    {m.content}
                  </p>
                </div>
              ) : (
                <div key={i}>
                  {m.steps?.map((step) => (
                    <p key={step.id} className="text-sm text-muted">
                      {step.status === "running" ? "…" : step.status === "done" ? "✓" : "✕"}{" "}
                      {step.status === "failed" ? `Failed: ${step.label}` : step.label}
                    </p>
                  ))}
                  <Markdown>{m.content}</Markdown>
                  {busy && i === messages.length - 1 && !m.content && (
                    <p className="animate-pulse text-sm text-muted">Thinking</p>
                  )}
                  {m.questions && i === messages.length - 1 && !busy && (
                    <QuestionCard questions={m.questions} onAnswer={send} />
                  )}
                </div>
              ),
            )}
            <div ref={bottom} />
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void send(input);
          }}
          className="mx-auto w-full max-w-3xl px-4 pb-4"
        >
          {error && (
            <p role="alert" className="mb-2 text-sm text-danger">
              {error}
            </p>
          )}
          <div className="flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  void send(input);
                }
              }}
              maxLength={4000}
              rows={2}
              aria-label="Message"
              placeholder="Ask a question"
              className="field flex-1 resize-none"
            />
            {busy ? (
              <button type="button" onClick={() => abort.current?.abort()} className="button">
                Stop
              </button>
            ) : (
              <button type="submit" disabled={!input.trim()} className="button">
                Send
              </button>
            )}
          </div>
        </form>
      </main>
    </div>
  );
}
