"use client";

import { useEffect, useRef } from "react";

interface ComposerProps {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  onStop: () => void;
  isStreaming: boolean;
}

export default function Composer({ value, onChange, onSend, onStop, isStreaming }: ComposerProps) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [value]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isStreaming && value.trim()) onSend();
    }
  }

  return (
    <div className="bg-paper-raised border border-paper-border rounded-2xl px-4 py-3 flex items-end gap-3 shadow-composer focus-within:border-signal/60 focus-within:shadow-[0_0_0_3px_rgba(14,143,99,0.12)] transition-all">
      <textarea
        ref={ref}
        rows={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="How can I help you today?"
        className="flex-1 resize-none bg-transparent outline-none text-[15px] leading-relaxed text-ink-900 placeholder:text-ink-400 max-h-[200px] py-1"
      />
      {isStreaming ? (
        <button
          onClick={onStop}
          className="shrink-0 h-9 w-9 rounded-full bg-ink-800 hover:bg-ink-900 flex items-center justify-center transition-colors"
          aria-label="Stop generating"
          title="Stop generating"
        >
          <span className="h-2.5 w-2.5 bg-white rounded-[2px]" />
        </button>
      ) : (
        <button
          onClick={onSend}
          disabled={!value.trim()}
          className="shrink-0 h-9 w-9 rounded-full bg-gradient-to-br from-signal-bright to-signal-dim disabled:from-ink-200 disabled:to-ink-200 disabled:text-ink-400 text-white flex items-center justify-center shadow-soft disabled:shadow-none transition-all"
          aria-label="Send message"
          title="Send message"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M12 19V5M12 5L6 11M12 5l6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
    </div>
  );
}
