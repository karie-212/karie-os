"use client";

import {
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  MessageSquare,
  PanelLeft,
  Plus,
  RotateCcw,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useToast } from "@/providers/toast-provider";

interface ChatThread {
  id: string;
  title: string;
  prompt: string;
  reply: string[];
  codeSnippets?: string[];
}

interface ClaudeModelOption {
  id: string;
  label: string;
  description: string;
}

const MODELS: ClaudeModelOption[] = [
  {
    id: "opus-5.5",
    label: "Opus 5.5",
    description: "Most capable for complex architecture & reasoning",
  },
  {
    id: "sonnet-5",
    label: "Sonnet 5",
    description: "Balanced speed for everyday engineering",
  },
  {
    id: "haiku-4.5",
    label: "Haiku 4.5",
    description: "Fastest for quick lookups and edits",
  },
];

const CHATS: ChatThread[] = [
  {
    id: "pg-index",
    title: "Review PostgreSQL index plan",
    prompt:
      "Help me verify whether a composite index on (tenant_id, created_at DESC) covers our paginated audit log query.",
    reply: [
      "Yes - filtering with an equality predicate on tenant_id and ordering by created_at DESC matches the B-tree index order directly, avoiding an extra sort node.",
      "Include the primary key as a tie-breaker in keyset pagination so rows sharing the exact same timestamp are never skipped or duplicated.",
    ],
    codeSnippets: [
      "CREATE INDEX idx_audit_tenant_created\n  ON audit_logs (tenant_id, created_at DESC, id DESC);",
    ],
  },
  {
    id: "rate-limit",
    title: "Rate limiter edge cases",
    prompt:
      "Should we use fixed window or sliding window counter in Redis for public API endpoints?",
    reply: [
      "A sliding window counter avoids the 2x boundary burst problem of fixed windows while keeping memory to two integer keys per client.",
      "Run the increment and TTL update inside a single Lua script so expiration is always atomic under concurrent traffic.",
    ],
  },
  {
    id: "clean-arch",
    title: "Service boundary cleanup",
    prompt:
      "Our order service is mixing SQL queries, webhook retries, and HTTP handlers in one module. Where should we draw the split?",
    reply: [
      "Keep HTTP parsing and status mapping in thin route handlers, move domain rules and transaction boundaries into a focused service layer, and isolate database queries in a repository module.",
      "Push webhook delivery to an outbox table plus a background worker so transient third-party failures never block checkout requests.",
    ],
  },
];

export function ClaudeApp() {
  const [activeId, setActiveId] = useState(CHATS[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedModelId, setSelectedModelId] = useState(MODELS[0].id);
  const [modelMenuOpen, setModelMenuOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, "up" | "down" | null>>(
    {}
  );
  const timerRef = useRef<number | null>(null);
  const modelMenuRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!modelMenuOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        modelMenuRef.current &&
        !modelMenuRef.current.contains(event.target as Node)
      ) {
        setModelMenuOpen(false);
      }
    };
    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, [modelMenuOpen]);

  const activeChat = CHATS.find((chat) => chat.id === activeId) ?? CHATS[0];
  const selectedModel =
    MODELS.find((model) => model.id === selectedModelId) ?? MODELS[0];
  const currentVote = feedback[activeChat.id] ?? null;

  const handleCopy = async () => {
    const text = [
      ...activeChat.reply,
      ...(activeChat.codeSnippets ?? []),
    ].join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(activeChat.id);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopiedId(null);
        timerRef.current = null;
      }, 1600);
    } catch {
      showToast("Could not copy response");
    }
  };

  const toggleVote = (vote: "up" | "down") => {
    setFeedback((prev) => ({
      ...prev,
      [activeChat.id]: prev[activeChat.id] === vote ? null : vote,
    }));
  };

  return (
    <div className="flex h-full bg-[#21201d] text-neutral-200">
      {sidebarOpen && (
        <aside className="hidden w-56 shrink-0 flex-col border-r border-white/[0.08] bg-[#191816] p-3 text-xs sm:flex">
          <div className="mb-3 flex items-center justify-between px-1.5">
            <span className="text-sm font-semibold tracking-tight text-neutral-100">
              Claude
            </span>
            <button
              type="button"
              aria-label="Collapse sidebar"
              onClick={() => setSidebarOpen(false)}
              className="rounded-md p-1 text-neutral-400 transition hover:bg-white/[0.07] hover:text-neutral-100"
            >
              <PanelLeft className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setActiveId(CHATS[0].id)}
            className="mb-4 flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-left font-medium text-neutral-200 transition hover:bg-white/[0.07]"
          >
            <Plus className="h-3.5 w-3.5 text-[#d97757]" />
            <span>New chat</span>
          </button>

          <p className="mb-1.5 px-2 text-[10.5px] font-medium text-neutral-500">
            Recents
          </p>
          <ul className="space-y-0.5">
            {CHATS.map((chat) => {
              const active = chat.id === activeChat.id;
              return (
                <li key={chat.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(chat.id)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition",
                      active
                        ? "bg-white/[0.09] text-neutral-100"
                        : "text-neutral-400 hover:bg-white/[0.04] hover:text-neutral-200"
                    )}
                  >
                    <MessageSquare className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
                    <span className="truncate">{chat.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-11 shrink-0 items-center justify-between gap-2 border-b border-white/[0.07] px-4">
          <div className="flex min-w-0 items-center gap-2">
            {!sidebarOpen && (
              <button
                type="button"
                aria-label="Expand sidebar"
                onClick={() => setSidebarOpen(true)}
                className="hidden rounded-md p-1 text-neutral-400 transition hover:bg-white/[0.07] hover:text-neutral-100 sm:inline-flex"
              >
                <PanelLeft className="h-4 w-4" />
              </button>
            )}
            <span className="truncate text-xs font-medium text-neutral-300">
              {activeChat.title}
            </span>
          </div>
          <span className="shrink-0 rounded-md bg-white/[0.05] px-2 py-0.5 text-[11px] text-neutral-400">
            {selectedModel.label}
          </span>
        </div>

        <div className="thin-scrollbar flex-1 overflow-y-auto px-5 py-6">
          <div className="mx-auto flex max-w-xl flex-col gap-5">
            <div className="ml-auto max-w-[85%] rounded-2xl bg-[#2f2e2a] px-4 py-3 text-[13px] leading-relaxed text-neutral-100">
              {activeChat.prompt}
            </div>

            <div className="space-y-3 text-[13px] leading-relaxed text-neutral-200">
              {activeChat.reply.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              {activeChat.codeSnippets?.map((snippet) => (
                <pre
                  key={snippet}
                  className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#181715] px-3.5 py-2.5 font-mono text-[11.5px] leading-relaxed text-neutral-200"
                >
                  <code>{snippet}</code>
                </pre>
              ))}

              <div className="flex items-center gap-1 pt-1 text-neutral-500">
                <button
                  type="button"
                  aria-label="Copy response"
                  onClick={handleCopy}
                  className="rounded-md p-1.5 transition hover:bg-white/[0.06] hover:text-neutral-200"
                >
                  {copiedId === activeChat.id ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Good response"
                  aria-pressed={currentVote === "up"}
                  onClick={() => toggleVote("up")}
                  className={cn(
                    "rounded-md p-1.5 transition hover:bg-white/[0.06]",
                    currentVote === "up"
                      ? "text-neutral-100"
                      : "hover:text-neutral-200"
                  )}
                >
                  <ThumbsUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Bad response"
                  aria-pressed={currentVote === "down"}
                  onClick={() => toggleVote("down")}
                  className={cn(
                    "rounded-md p-1.5 transition hover:bg-white/[0.06]",
                    currentVote === "down"
                      ? "text-neutral-100"
                      : "hover:text-neutral-200"
                  )}
                >
                  <ThumbsDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Retry response"
                  onClick={() => showToast("Simulated response - ready to chat")}
                  className="rounded-md p-1.5 transition hover:bg-white/[0.06] hover:text-neutral-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="shrink-0 px-5 pb-4 pt-2">
          <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-[#2b2a27] px-4 py-3">
            <p className="text-[13px] text-neutral-500">Reply to Claude...</p>
            <div className="mt-3 flex items-center justify-between">
              <div ref={modelMenuRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={modelMenuOpen}
                  onClick={() => setModelMenuOpen((open) => !open)}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11.5px] font-medium text-neutral-300 transition hover:bg-white/[0.07] hover:text-neutral-100"
                >
                  <span>{selectedModel.label}</span>
                  <ChevronDown
                    className={cn(
                      "h-3 w-3 text-neutral-400 transition-transform",
                      modelMenuOpen && "rotate-180"
                    )}
                  />
                </button>

                {modelMenuOpen && (
                  <div
                    role="listbox"
                    aria-label="Select Claude model"
                    className="absolute bottom-full left-0 z-20 mb-2 w-64 overflow-hidden rounded-xl border border-white/10 bg-[#262522] p-1 shadow-2xl shadow-black/50"
                  >
                    {MODELS.map((model) => {
                      const active = model.id === selectedModel.id;
                      return (
                        <button
                          key={model.id}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            setSelectedModelId(model.id);
                            setModelMenuOpen(false);
                          }}
                          className={cn(
                            "flex w-full items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition",
                            active
                              ? "bg-white/[0.08] text-neutral-100"
                              : "text-neutral-300 hover:bg-white/[0.05]"
                          )}
                        >
                          <span className="min-w-0">
                            <span className="block text-xs font-medium text-neutral-100">
                              {model.label}
                            </span>
                            <span className="block text-[11px] text-neutral-400">
                              {model.description}
                            </span>
                          </span>
                          {active && (
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d97757]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#d97757] text-white"
              >
                <ArrowUp className="h-3.5 w-3.5" strokeWidth={2.2} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
