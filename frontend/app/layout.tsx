import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PreLegal — Mutual NDA Creator",
  description: "Create a Mutual Non-Disclosure Agreement using Common Paper standard templates.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 antialiased">
        <header className="bg-slate-900 text-white px-6 py-4 shadow-md">
          <div className="max-w-screen-xl mx-auto flex items-center gap-3">
            <span className="text-xl font-bold tracking-tight">PreLegal</span>
            <span className="text-slate-400 text-sm">|</span>
            <span className="text-slate-300 text-sm">Mutual NDA Creator</span>
          </div>
        </header>
        <main className="max-w-screen-xl mx-auto px-4 py-6">{children}</main>
        <footer className="text-center text-xs text-slate-400 py-4">
          Templates sourced from{" "}
          <a
            href="https://commonpaper.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Common Paper
          </a>{" "}
          under{" "}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            CC BY 4.0
          </a>
        </footer>
      </body>
    </html>
  );
}
