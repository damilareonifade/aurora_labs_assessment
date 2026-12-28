"use client";

import { useState } from "react";

import type { Question } from "@/lib/types";

export default function QuestionCard({
  questions,
  onAnswer,
}: {
  questions: Question[];
  onAnswer: (answer: string) => void;
}) {
  const [picked, setPicked] = useState<Record<number, string[]>>({});
  const choices = questions.map((q, i) => ({ ...q, i })).filter((q) => q.options.length > 0);
  if (choices.length === 0) return null; // free-text questions are answered in the box below

  function toggle(index: number, label: string, multi: boolean) {
    setPicked((current) => {
      const now = current[index] ?? [];
      if (!multi) return { ...current, [index]: [label] };
      const next = now.includes(label) ? now.filter((l) => l !== label) : [...now, label];
      return { ...current, [index]: next };
    });
  }

  const complete = choices.every((q) => picked[q.i]?.length);
  const answer = () =>
    onAnswer(
      choices.length === 1
        ? picked[choices[0].i].join(", ")
        : choices.map((q) => `${q.question} ${picked[q.i].join(", ")}`).join("\n"),
    );

  return (
    <div className="mt-3 space-y-3 rounded-lg border border-line p-3">
      {choices.map((q) => (
        <fieldset key={q.i}>
          <legend className="mb-2 text-sm font-medium">{q.question}</legend>
          <div className="flex flex-wrap gap-2">
            {q.options.map((option) => {
              const on = picked[q.i]?.includes(option.label) ?? false;
              return (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={on}
                  title={option.description}
                  onClick={() => toggle(q.i, option.label, q.multiSelect)}
                  className={`rounded-full border px-3 py-1 text-sm ${on ? "border-accent bg-accent text-white" : "border-line hover:bg-subtle"}`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
      <button onClick={answer} disabled={!complete} className="button">
        Send answer
      </button>
    </div>
  );
}
