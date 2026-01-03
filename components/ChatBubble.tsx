"use client";

import { ReactNode } from "react";

type ChatBubbleProps = {
  role: "user" | "assistant";
  content: ReactNode;
  meta?: ReactNode;
};

export function ChatBubble({ role, content, meta }: ChatBubbleProps) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xl rounded-2xl border px-4 py-3 shadow-sm ${
          isUser
            ? "border-primary-100 bg-primary-50 text-slate-900"
            : "border-emerald-100 bg-white text-slate-900"
        }`}
      >
        <div className="text-sm leading-relaxed">{content}</div>
        {meta ? <div className="mt-2 text-xs text-slate-600">{meta}</div> : null}
      </div>
    </div>
  );
}

export default ChatBubble;
