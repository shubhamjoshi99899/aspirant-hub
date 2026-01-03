"use client";

import { useEffect, useMemo, useState } from "react";
import ChatBubble from "./ChatBubble";
import type { AIResponse } from "@/lib/ai/types";
import type { SavedDoubt } from "@/lib/profile/types";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  aiResponse?: AIResponse;
};

const makeId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);

const defaultDisclaimer =
  "⚠️ Not official advice. Always verify with the official notification before relying on this answer.";

type ChatVariant = "card" | "full";

export function AspirantChat({ examId, variant = "card" }: { examId?: string; variant?: ChatVariant }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [recentDoubts, setRecentDoubts] = useState<SavedDoubt[]>([]);
  const [latestResponse, setLatestResponse] = useState<AIResponse | null>(null);
  const [lastAsked, setLastAsked] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [provider, setProvider] = useState<"openai" | "gemini">("openai");

  const canSave = useMemo(() => Boolean(latestResponse && lastAsked), [latestResponse, lastAsked]);
  const hasAssistantReply = useMemo(
    () => messages.some((msg) => msg.role === "assistant"),
    [messages]
  );

  const fetchRecent = async () => {
    try {
      const res = await fetch(`/api/ai/chat${examId ? `?examId=${encodeURIComponent(examId)}` : ""}`, {
        method: "GET"
      });
      if (!res.ok) throw new Error("Failed to load previous doubts");
      const data = (await res.json()) as { recentDoubts?: SavedDoubt[] };
      setRecentDoubts(data.recentDoubts ?? []);
    } catch (err) {
      console.error(err);
      setError("Could not load previous doubts.");
    }
  };

  useEffect(() => {
    fetchRecent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examId]);

  const sendQuestion = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    setLoading(true);
    setError(null);
    setLastAsked(trimmed);
    setMessages((prev) => [...prev, { id: makeId(), role: "user", content: trimmed }]);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed, examId, provider })
      });
      if (!res.ok) throw new Error("AI unavailable");
      const data = (await res.json()) as AIResponse;
      const aiMsg: ChatMessage = { id: makeId(), role: "assistant", content: data.answer, aiResponse: data };
      setMessages((prev) => [...prev, aiMsg]);
      setLatestResponse(data);
      setInput("");
    } catch (err) {
      console.error(err);
      setError("Could not get an answer right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const saveAnswer = async () => {
    if (!latestResponse || !lastAsked || saving) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/ai/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examId,
          aiResponse: latestResponse,
          question: lastAsked,
          topic: latestResponse.tags?.[0]
        })
      });
      if (!res.ok) throw new Error("Failed to save");
      const data = (await res.json()) as { recentDoubts?: SavedDoubt[] };
      setRecentDoubts(data.recentDoubts ?? []);
    } catch (err) {
      console.error(err);
      setError("Could not save this answer.");
    } finally {
      setSaving(false);
    }
  };

  const markHelpful = async (doubtId: string, helpful: boolean) => {
    try {
      const res = await fetch("/api/ai/helpful", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ doubtId, helpful })
      });
      if (!res.ok) throw new Error("Failed to update helpful flag");
      const data = (await res.json()) as { updated?: SavedDoubt; recentDoubts?: SavedDoubt[] };
      if (data.recentDoubts) {
        setRecentDoubts(data.recentDoubts);
      } else if (data.updated) {
        setRecentDoubts((prev) => prev.map((d) => (d.id === data.updated?.id ? data.updated : d)));
      }
    } catch (err) {
      console.error(err);
      setError("Could not record feedback.");
    }
  };

  const renderProviderFilters = () => (
    <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-700 shadow-sm">
      <span className="hidden pl-1 text-[11px] uppercase tracking-[0.2em] text-slate-500 sm:inline">
        Model
      </span>
      {[
        { id: "openai" as const, label: "ChatGPT" },
        { id: "gemini" as const, label: "Gemini" }
      ].map((option) => (
        <button
          key={option.id}
          onClick={() => setProvider(option.id)}
          className={`rounded-full px-3 py-1 transition ${
            provider === option.id
              ? "bg-slate-900 text-white shadow-sm"
              : "text-slate-700 hover:bg-slate-100"
          }`}
          type="button"
        >
          {option.label}
        </button>
      ))}
    </div>
  );

  const renderMessages = () => (
    <div className="flex flex-1 flex-col gap-3 overflow-y-auto rounded-2xl border border-slate-100 bg-gradient-to-b from-white to-slate-50 p-4">
      {messages.length === 0 ? (
        <p className="text-sm text-slate-600">
          Ask your first question to start a chat. Context from your profile and previous doubts is applied automatically.
        </p>
      ) : (
        messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            role={msg.role}
            content={
              <div className="space-y-2">
                <p>{msg.content}</p>
                {msg.aiResponse?.sources?.length ? (
                  <div className="flex flex-wrap gap-2 text-xs">
                    {msg.aiResponse.sources.map((source) => (
                      <a
                        key={`${source.title}-${source.url}`}
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center rounded-full bg-white px-2 py-1 font-semibold text-primary-700 underline decoration-dotted underline-offset-4"
                      >
                        {source.title}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            }
            meta={
              msg.aiResponse ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white px-2 py-1 text-[11px] font-semibold text-slate-700">
                    Confidence: {msg.aiResponse.confidence}
                  </span>
                  {msg.aiResponse.tags?.length ? (
                    <span className="flex flex-wrap items-center gap-1 text-[11px] uppercase tracking-[0.1em] text-slate-500">
                      Tags:
                      {msg.aiResponse.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-slate-100 px-2 py-0.5 font-semibold text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </span>
                  ) : null}
                  <span className="text-[11px] text-amber-800">
                    {msg.aiResponse.disclaimer || defaultDisclaimer}
                  </span>
                </div>
              ) : undefined
            }
          />
        ))
      )}
      {loading ? (
        <div className="flex justify-start">
          <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-600">
            AI is typing...
          </span>
        </div>
      ) : null}
    </div>
  );

  const renderSaved = (dense?: boolean) => (
    <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">Saved</p>
          <h4 className="text-sm font-semibold text-slate-900">Recent conversations</h4>
        </div>
        <span className="text-[11px] text-slate-500">Last {recentDoubts.length || 0}</span>
      </div>
      {recentDoubts.length === 0 ? (
        <p className="text-sm text-slate-600">
          Saved answers will appear here for quick recall.
        </p>
      ) : (
        <ul className="space-y-3">
          {recentDoubts.map((doubt) => (
            <li
              key={doubt.id}
              className={`rounded-xl border border-slate-200 bg-slate-50 p-3 ${dense ? "shadow-none" : "shadow-sm"}`}
            >
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-900 line-clamp-2">{doubt.question}</p>
                <p className="text-xs text-slate-700 line-clamp-3">{doubt.answer}</p>
                <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-slate-500">
                  {doubt.topic && <span className="rounded-full bg-white px-2 py-0.5 text-slate-700">{doubt.topic}</span>}
                  <span>Confidence: {doubt.confidence}</span>
                  <span>{new Date(doubt.ts || Date.now()).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="mt-2 flex justify-between">
                <button
                  onClick={() => setMessages((prev) => [
                    ...prev,
                    { id: makeId(), role: "assistant", content: doubt.answer, aiResponse: {
                      answer: doubt.answer,
                      confidence: doubt.confidence,
                      sources: [],
                      tags: doubt.topic ? [doubt.topic] : [],
                      disclaimer: defaultDisclaimer
                    } }
                  ])}
                  className="text-[11px] font-semibold text-primary-700 underline decoration-dotted underline-offset-4"
                  type="button"
                >
                  Re-open
                </button>
                <button
                  onClick={() => markHelpful(doubt.id, !doubt.helpful)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                    doubt.helpful
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                  type="button"
                >
                  {doubt.helpful ? "Helpful" : "Mark helpful"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  const composer = (
    <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <label className="text-xs font-semibold text-slate-700">Your doubt</label>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={variant === "full" ? 4 : 3}
        placeholder="Ask about eligibility, preparation, or strategy..."
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none ring-primary-200 focus:border-primary-500 focus:ring-2"
      />
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={sendQuestion}
          disabled={!input.trim() || loading}
          className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Thinking..." : "Ask"}
        </button>
        <button
          onClick={saveAnswer}
          disabled={!canSave || saving}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save answer"}
        </button>
        {error && <span className="text-xs font-semibold text-rose-600">{error}</span>}
      </div>
    </div>
  );

  if (variant === "full") {
    return (
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          {renderSaved(true)}
        </aside>

        <section className="space-y-3 rounded-3xl border border-slate-800/40 bg-white/80 p-4 shadow-2xl backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Ask a doubt
              </p>
              <h3 className="text-lg font-semibold text-slate-900">Aspirant Intelligence</h3>
            </div>
            <div className="flex items-center gap-2">
              {renderProviderFilters()}
              <span className="hidden rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-amber-800 sm:inline">
                Anonymous profile
              </span>
            </div>
          </div>

          <div className="flex min-h-[420px] flex-col gap-3">
            {!hasAssistantReply && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-inner">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">What you get</p>
                <h4 className="text-lg font-semibold text-slate-900">Conversational AI like ChatGPT & Gemini</h4>
                <p className="mt-1 text-sm text-slate-700">
                  Choose ChatGPT or Gemini, ask follow-ups, and we will keep your context. Answers cite sources and carry a clear disclaimer.
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                  <li className="rounded-xl border border-emerald-100 bg-white px-3 py-2 text-sm text-slate-800">
                    ✅ Cited responses with confidence labels.
                  </li>
                  <li className="rounded-xl border border-blue-100 bg-white px-3 py-2 text-sm text-slate-800">
                    ✅ Saved conversations on the left for quick recall.
                  </li>
                  <li className="rounded-xl border border-amber-100 bg-white px-3 py-2 text-sm text-slate-800">
                    ✅ Quick model switcher to compare styles.
                  </li>
                </ul>
              </div>
            )}
            {renderMessages()}
            {composer}
            <div className="lg:hidden">{renderSaved(true)}</div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">Ask a doubt</p>
          <h3 className="text-lg font-semibold text-slate-900">Aspirant Intelligence (beta)</h3>
        </div>
        {renderProviderFilters()}
      </div>

      {composer}

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-semibold text-slate-900">Conversation</h4>
          {loading && <span className="text-xs text-slate-500">Generating...</span>}
        </div>
        {renderMessages()}
      </div>

      {renderSaved()}
    </div>
  );
}

export default AspirantChat;
