import Link from "next/link";
import type { Metadata } from "next";
import { AspirantChat } from "@/components/AspirantChat";

export const metadata: Metadata = {
  title: "Ask a doubt | Aspirant Intelligence",
  description:
    "Chat with a GPT-style mentor for exam doubts, eligibility clarifications, and preparation tips backed by official sources."
};

export default function AskPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-10">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-100 transition hover:-translate-y-0.5 hover:border-slate-600 hover:bg-slate-800"
          >
            ← Back home
          </Link>
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200">
            Beta chat experience
          </span>
        </div>

        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">Ask a doubt</p>
          <h1 className="text-3xl font-semibold sm:text-4xl">Chat like ChatGPT, Gemini, or Perplexity</h1>
          <p className="max-w-3xl text-lg text-slate-200">
            Compare answers across ChatGPT and Gemini style filters, see sources, and keep your exam doubts in one place.
            Saved threads live on the left; the chat stays centered like a modern AI workspace.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#chat"
              className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              Start chatting
            </Link>
            <Link
              href="/exams"
              className="inline-flex items-center justify-center rounded-lg border border-slate-800 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-slate-600 hover:bg-slate-900"
            >
              View exam list
            </Link>
          </div>
        </header>

        <section
          id="chat"
          className="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/70 to-slate-950 p-1 shadow-2xl"
        >
          <div className="rounded-[22px] border border-slate-800 bg-white/5 p-1 backdrop-blur">
            <div className="rounded-[18px] border border-white/5 bg-slate-50/90 p-4 shadow-xl">
              <AspirantChat variant="full" />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
