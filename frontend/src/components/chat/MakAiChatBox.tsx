import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bot, RotateCcw, Send, Sparkles, X } from "lucide-react";
import { FLOATING_BUTTON_SIZE_CLASS } from "../layout/FloatingWhatsApp";
import {
  generateLocalMakReply,
  getSuggestedLinks,
  type ChatMessage,
  type SuggestedLink,
} from "../../lib/makKnowledge";

interface UiMessage extends ChatMessage {
  id: string;
  links?: SuggestedLink[];
}

const QUICK_PROMPTS = [
  { label: "All Services", prompt: "What services does MAK Consultancy offer across its 5 divisions?" },
  { label: "Products", prompt: "Tell me about MAK PulseOps ERP, MAK AssistAI, and MAK StayFlow." },
  { label: "Solutions", prompt: "What business solutions does MAK Consultancy provide?" },
  { label: "Work Done", prompt: "Tell me everything done in MAK Consultancy including projects and case studies." },
  { label: "Contact", prompt: "How can I contact MAK Consultancy or book a consultation?" },
];

const WELCOME_MESSAGE: UiMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hello! I am the **MAK Consultancy AI Assistant**. Ask me anything about our **5 service divisions**, **proprietary SaaS & AI products**, **business solutions**, **delivered client work** (MSlotus Resorts & Inn, Pepper Cloude Restaurant), **tech stack**, or how to **book a consultation**.",
  links: [
    { label: "Services", to: "/services" },
    { label: "Products", to: "/products" },
    { label: "Solutions", to: "/solutions" },
  ],
};

function renderFormattedText(text: string): ReactNode {
  return text.split("\n").map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={lineIdx} className="block min-h-[1em]">
        {parts.map((part, partIdx) => {
          if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
            return (
              <strong key={partIdx} className="font-semibold text-[#111827] dark:text-white">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={partIdx}>{part}</span>;
        })}
      </span>
    );
  });
}

export function MakAiChatBox() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [modeLabel, setModeLabel] = useState<string>("AI Assistant");
  const [messages, setMessages] = useState<UiMessage[]>([WELCOME_MESSAGE]);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open, loading]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
    };
  }, [open]);

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMsg: UiMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    const apiPayload: ChatMessage[] = nextHistory
      .filter((m) => m.id !== "welcome")
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }));

    let replyText = "";
    let usedMode = "MAK Knowledge";

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiPayload }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          reply?: string;
          mode?: "ai" | "local";
          provider?: string;
        };
        if (data.reply) {
          replyText = data.reply;
          if (data.mode === "ai") {
            usedMode =
              data.provider === "gemini"
                ? "Gemini AI"
                : data.provider === "groq"
                  ? "AI Live (Groq)"
                  : "AI Live";
          }
        }
      }
    } catch {
      // Fall back to local MAK knowledge base below
    }

    if (!replyText) {
      replyText = generateLocalMakReply(text);
    }

    setModeLabel(usedMode);
    setMessages((prev) => [
      ...prev,
      {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: replyText,
        links: getSuggestedLinks(`${text} ${replyText}`),
      },
    ]);
    setLoading(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const resetChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setModeLabel("AI Assistant");
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open MAK AI Assistant"
          className={`no-print fixed bottom-[5.5rem] right-3 sm:bottom-[6.5rem] sm:right-5 z-40 ${FLOATING_BUTTON_SIZE_CLASS} border border-[#D4A017]/60 bg-[#111827] text-[#F5C542] shadow-md shadow-slate-950/25 hover:border-[#F5C542] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017]`}
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span>MAK AI</span>
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label="MAK Consultancy AI Assistant"
          className="no-print fixed inset-x-3 bottom-3 top-20 sm:inset-auto sm:bottom-6 sm:right-6 sm:w-[400px] md:w-[430px] sm:h-[580px] sm:max-h-[82vh] z-50 flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B0F19] shadow-2xl"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-2 bg-[#111827] px-4 py-3 text-white border-b border-slate-800 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold-metallic text-[#111827]">
                <Bot className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-sm font-bold truncate">MAK Consultancy AI</h2>
                  <span className="rounded-full bg-[#D4A017]/20 px-2 py-0.5 text-[10px] font-semibold text-[#F5C542] shrink-0">
                    {modeLabel}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 truncate">
                  Services · Solutions · Products · Projects
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Reset conversation"
                title="New conversation"
                className="p-1.5 rounded-lg text-slate-300 hover:text-[#F5C542] hover:bg-slate-800 transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close MAK AI Assistant"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick Topic Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 px-3 py-2 shrink-0">
            {QUICK_PROMPTS.map((item) => (
              <button
                key={item.label}
                type="button"
                disabled={loading}
                onClick={() => void sendMessage(item.prompt)}
                className="whitespace-nowrap rounded-full border border-[#D4A017]/40 bg-white dark:bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-[#111827] dark:text-slate-200 hover:border-[#D4A017] hover:text-[#B8860B] dark:hover:text-[#F5C542] transition-colors disabled:opacity-50"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3.5 bg-white dark:bg-[#0B0F19]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed space-y-1 ${
                    msg.role === "user"
                      ? "bg-[#111827] text-white rounded-br-sm"
                      : "bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-bl-sm"
                  }`}
                >
                  {renderFormattedText(msg.content)}
                </div>

                {msg.role === "assistant" && msg.links && msg.links.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5 max-w-[90%]">
                    {msg.links.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D4A017]/40 bg-[#FEFCE8]/70 dark:bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-[#B8860B] dark:text-[#F5C542] hover:border-[#D4A017] transition-colors"
                      >
                        {link.label}
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-3.5 py-2.5 text-xs text-slate-500 dark:text-slate-400">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 p-3 shrink-0"
          >
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
                placeholder="Ask about services, products, solutions..."
                aria-label="Ask MAK Consultancy AI"
                className="flex-1 min-w-0 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-[#111827] dark:text-white placeholder:text-slate-400 focus:border-[#D4A017] focus:outline-none focus:ring-2 focus:ring-[#D4A017]/25"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-metallic text-[#111827] shadow-gold transition-opacity hover:opacity-95 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}
