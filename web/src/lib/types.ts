export type Thread = { id: string; title: string; updated_at: string };
export type Step = { id: number; tool: string; label: string; status: "running" | "done" | "failed" };
export type Question = {
  question: string;
  multiSelect: boolean;
  options: { label: string; description: string }[];
};
export type Message = {
  role: "user" | "assistant";
  content: string;
  steps?: Step[];
  questions?: Question[];
};
export type KnowledgeDocument = {
  id: string;
  title: string;
  source: string;
  chunks: number;
  created_at: string;
};
