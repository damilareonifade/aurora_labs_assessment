import type { Metadata } from "next";

import "../globals.css";

export const metadata: Metadata = {
  title: "Aurora",
  description: "Aurora Labs assistant",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="flex h-dvh flex-col">{children}</body>
    </html>
  );
}
