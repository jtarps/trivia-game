import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trivia Game",
  description: "Test your knowledge with fun trivia questions!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        <div className="min-h-screen flex flex-col">
          <header className="border-b border-slate-800 px-4 py-3">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
              <a href="/" className="text-xl font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
                Trivia Game
              </a>
              <nav className="flex gap-4 text-sm">
                <a href="/" className="text-slate-400 hover:text-slate-200 transition-colors">
                  Play
                </a>
                <a href="/leaderboard" className="text-slate-400 hover:text-slate-200 transition-colors">
                  Leaderboard
                </a>
              </nav>
            </div>
          </header>
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
