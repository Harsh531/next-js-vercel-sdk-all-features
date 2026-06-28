import type { Metadata } from "next";
import { Sidebar } from "@/components/layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Utilities Hub",
  description: "Streaming + Generate + AI Tools Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="h-screen bg-zinc-950 text-white flex">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>

      </body>
    </html>
  );
}