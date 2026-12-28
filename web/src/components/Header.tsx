import Link from "next/link";

export default function Header({ current }: { current: "chat" | "knowledge" }) {
  const link = (name: "chat" | "knowledge", href: "/chat" | "/knowledge", label: string) => (
    <Link
      href={href}
      aria-current={current === name ? "page" : undefined}
      className={`rounded-md px-3 py-1.5 text-sm ${current === name ? "bg-subtle font-medium" : "text-muted hover:text-foreground"}`}
    >
      {label}
    </Link>
  );

  return (
    <header className="flex items-center gap-4 border-b border-line px-4 py-2">
      <span className="font-semibold text-accent">Aurora</span>
      <nav className="flex gap-1">
        {link("chat", "/chat", "Chat")}
        {link("knowledge", "/knowledge", "Knowledge base")}
      </nav>
    </header>
  );
}
