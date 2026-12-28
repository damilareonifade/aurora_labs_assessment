"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="space-y-3 p-6">
      <p>Aurora could not load. Check that the agent is running on port 8000.</p>
      <button onClick={reset} className="button">
        Try again
      </button>
    </main>
  );
}
