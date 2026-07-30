"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import UserIcon from '@/icons/user';
import LogoIcon from "@/icons/Logo";

export type ChatRole = "user" | "assistant";

export interface ChatMessageData {
  id: string;
  role: ChatRole;
  content: string;
}

export default function Message({ role, content }: ChatMessageData) {
  const isUser = role === "user";

  return (
    <div className={`flex gap-2 animate-fadeUp ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`mt-0.5 h-12 w-12 shrink-0 flex items-center justify-center text-[11px] font-semibold font-display ${isUser
            ? "bg-signal text-white rounded-full h-8 w-8"
            : ""
          }`}
      >
        {isUser ? <UserIcon /> : <LogoIcon />}
      </div>

      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-[15px] ${isUser
            ? "bg-signal-soft text-ink-900 rounded-tr-sm"
            : "bg-paper-raised shadow-soft text-ink-900 rounded-tl-sm"
          }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap leading-relaxed">{content}</p>
        ) : (
          <div className="prose-chat">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content || "…"}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}
