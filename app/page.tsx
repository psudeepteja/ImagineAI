"use client";

import { useEffect, useRef, useState } from "react";
import Sidebar, { ConversationSummary } from "@/components/Sidebar";
import Message, { ChatMessageData } from "@/components/Message";
import ThinkingDots from "@/components/ThinkingDots";
import Composer from "@/components/Composer";
import LogoIcon from "@/icons/Logo";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface Conversation {
  id: string;
  title: string;
  messages: ChatMessageData[];
}

const STORAGE_KEY = "relay-conversations";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export default function Home() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed: Conversation[] = JSON.parse(raw);
        setConversations(parsed);
        if (parsed.length > 0) setActiveId(parsed[0].id);
      } catch {
        /* ignore corrupt storage */
      }
    }
  }, []);

  // Persist on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversations, activeId, isStreaming]);

  const active = conversations.find((c) => c.id === activeId) ?? null;

  function newConversation() {
    const conv: Conversation = { id: uid(), title: "New chat", messages: [] };
    setConversations((prev) => [conv, ...prev]);
    setActiveId(conv.id);
  }

  function deleteConversation(id: string) {
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeId === id) setActiveId(null);
  }

  function updateConversation(id: string, updater: (c: Conversation) => Conversation) {
    setConversations((prev) => prev.map((c) => (c.id === id ? updater(c) : c)));
  }

  async function handleSend() {
    const text = input.trim();
    if (!text || isStreaming) return;

    setErrorMsg(null);
    setInput("");

    let convId = activeId;
    if (!convId) {
      const conv: Conversation = { id: uid(), title: "New chat", messages: [] };
      setConversations((prev) => [conv, ...prev]);
      convId = conv.id;
      setActiveId(convId);
    }

    const userMsg: ChatMessageData = { id: uid(), role: "user", content: text };
    const assistantMsg: ChatMessageData = { id: uid(), role: "assistant", content: "" };

    updateConversation(convId, (c) => ({
      ...c,
      title: c.messages.length === 0 ? text.slice(0, 40) : c.title,
      messages: [...c.messages, userMsg, assistantMsg],
    }));

    const history = [
      ...(conversations.find((c) => c.id === convId)?.messages ?? []),
      userMsg,
    ].map((m) => ({ role: m.role, content: m.content }));

    const controller = new AbortController();
    abortRef.current = controller;
    setIsStreaming(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({ error: "Something went wrong." }));
        throw new Error(data.error || "Request failed");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        const snapshot = acc;
        updateConversation(convId, (c) => ({
          ...c,
          messages: c.messages.map((m) =>
            m.id === assistantMsg.id ? { ...m, content: snapshot } : m
          ),
        }));
      }
    } catch (err: any) {
      if (err.name !== "AbortError") {
        setErrorMsg(err.message || "Something went wrong talking to the model.");
        updateConversation(convId, (c) => ({
          ...c,
          messages: c.messages.filter((m) => m.id !== assistantMsg.id),
        }));
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }

  function handleStop() {
    abortRef.current?.abort();
  }

  const summaries: ConversationSummary[] = conversations.map((c) => ({ id: c.id, title: c.title }));

  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setSidebarOpen(isDesktop);
  }, [isDesktop]);

  return (
    <div className="flex h-screen bg-[#fff]">
      <Sidebar
        conversations={summaries}
        activeId={activeId}
        onSelect={(id) => {
          setActiveId(id);
          if (!isDesktop) setSidebarOpen(false);
        }}
        onNew={newConversation}
        onDelete={deleteConversation}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col h-screen">
        {/* <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 80" width="240" height="80">
          <text x="72" y="40"
            fontFamily="OpenAI Sans, OpenAI Sans Variable Scripts, sans-serif"
            fontSize="28"
            fontWeight="700"
            fill="#111827">
            Imagine<tspan fill="#111827">AI</tspan>
          </text>
        </svg> */}
        <div className="flex items-center px-5 pt-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden mr-3 text-[#7C3AED] hover:text-dim p-1"
            aria-label="Open sidebar"
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>


          <span className="text-[#2563EB] text-3xl font-extrabold">Imagine</span><span className="text-[#7C3AED] text-3xl font-bold">AI</span>

        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto w-full px-5 pt-10 pb-6">
            {!active || active.messages.length === 0 ? (
              <div className="h-[60vh] flex flex-col items-center justify-center text-center">
                <span className="relative flex h-20 w-20 items-center justify-center">
                  <LogoIcon />
                </span>
                <h2 className="font-display italic text-3xl text-ink-950">What's on your mind?</h2>

              </div>
            ) : (
              <div className="space-y-7">
                {active.messages.map((m) =>
                  m.role === "assistant" && m.content === "" && isStreaming ? (
                    <ThinkingDots key={m.id} />
                  ) : (
                    <Message key={m.id} id={m.id} role={m.role} content={m.content} />
                  )
                )}
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>

        <div className="max-w-3xl mx-auto w-full px-5 pb-6">
          {errorMsg && (
            <div className="mb-3 text-xs text-clay bg-clay-soft border border-clay/25 rounded-lg px-3 py-2">
              {errorMsg}
            </div>
          )}
          <Composer
            value={input}
            onChange={setInput}
            onSend={handleSend}
            onStop={handleStop}
            isStreaming={isStreaming}
          />
          <p className="text-[11px] text-ink-400 text-center mt-2.5">
            ImagineAI can make mistakes. Check important info.
          </p>
        </div>
      </main>
    </div>
  );
}
