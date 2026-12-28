"use client";

import { FormEvent, useEffect, useState } from "react";

import { api, errorText } from "@/lib/api";
import type { KnowledgeDocument } from "@/lib/types";

export default function KnowledgeBase() {
  const [documents, setDocuments] = useState<KnowledgeDocument[] | null>(null);
  const [version, setVersion] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api("documents").then(async (response) => {
      if (!active) return;
      if (response.ok) setDocuments(await response.json());
      else setError(await errorText(response));
    });
    return () => {
      active = false;
    };
  }, [version]);

  async function run(request: () => Promise<Response>): Promise<boolean> {
    setBusy(true);
    setError("");
    try {
      const response = await request();
      if (!response.ok) {
        setError(await errorText(response));
        return false;
      }
      setVersion((v) => v + 1);
      return true;
    } catch {
      setError("Could not reach the server.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = new FormData(form);
    if (await run(() => api("ingest/file", { method: "POST", body }))) form.reset();
  }

  async function paste(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const body = JSON.stringify(Object.fromEntries(new FormData(form)));
    const headers = { "Content-Type": "application/json" };
    if (await run(() => api("ingest/text", { method: "POST", headers, body }))) form.reset();
  }

  return (
    <main className="mx-auto w-full max-w-3xl space-y-8 overflow-y-auto px-4 py-6">
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <form onSubmit={upload} className="space-y-3">
          <h2 className="font-semibold">Upload a file</h2>
          <input
            type="file"
            name="file"
            required
            accept=".txt,.md,.pdf,.csv,.json"
            className="block w-full text-sm"
          />
          <p className="text-sm text-muted">TXT, Markdown, PDF, CSV or JSON, up to 10 MB.</p>
          <button disabled={busy} className="button">
            Upload
          </button>
        </form>
        <form onSubmit={paste} className="space-y-3">
          <h2 className="font-semibold">Paste text</h2>
          <input name="title" required maxLength={200} placeholder="Title" className="field w-full" />
          <textarea name="text" required rows={4} placeholder="Text" className="field w-full" />
          <button disabled={busy} className="button">
            Add
          </button>
        </form>
      </div>

      <section>
        <h2 className="mb-3 font-semibold">Documents</h2>
        {documents === null && !error && <p className="text-sm text-muted">Loading</p>}
        {documents?.length === 0 && (
          <p className="text-sm text-muted">No documents yet. The assistant has nothing to search.</p>
        )}
        <ul className="divide-y divide-line">
          {documents?.map((d) => (
            <li key={d.id} className="flex items-center gap-3 py-2">
              <span className="min-w-0 flex-1 truncate">{d.title}</span>
              <span className="text-sm text-muted">
                {d.chunks} passages · {d.created_at.slice(0, 10)}
              </span>
              <button
                disabled={busy}
                onClick={() => {
                  if (window.confirm(`Delete "${d.title}"?`)) {
                    void run(() => api(`documents/${d.id}`, { method: "DELETE" }));
                  }
                }}
                className="text-sm text-danger"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
