import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { properties, formatZAR } from "@/lib/mock-data";
import { useLeadSpine } from "@/lib/lead-spine";

type Msg =
  | { role: "assistant"; text: string; cards?: string[] }
  | { role: "user"; text: string };

const suggestions = [
  "Show me 3-bed homes under R4m in Ballito",
  "I want Primo to manage my rental property",
  "Connect me with a conveyancing attorney",
  "Book a valuation for my house",
];

const intro: Msg = {
  role: "assistant",
  text:
    "Hi, I'm the Primo Assistant. I can search listings, book viewings or valuations, hand you off to a conveyancer, or route your enquiry to the right branch. Anything I capture is stored with your consent under POPIA.",
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([intro]);
  const [input, setInput] = useState("");
  const [consent, setConsent] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addLead } = useLeadSpine();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  function send(text: string) {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => respond(text), 400);
  }

  function respond(text: string) {
    const t = text.toLowerCase();
    // Search intent
    if (/(show|find|search|looking|bed|bedroom|under|ballito|pretoria|rent|buy)/.test(t)) {
      const price = parseFloat((t.match(/under r?\s*(\d+(?:\.\d+)?)\s*m/) || [])[1] ?? "999");
      const beds = parseInt((t.match(/(\d+)\s*-?\s*bed/) || [])[1] ?? "0", 10);
      const loc = /ballito|dolphin|zimbali|simbithi|westbrook/.test(t)
        ? "ballito"
        : /pretoria|menlo|waterkloof|loftus/.test(t)
        ? "menlo-park"
        : null;
      const matched = properties.filter(
        (p) =>
          (beds === 0 || p.bedrooms >= beds) &&
          (loc === null || p.branch === loc || (loc === "menlo-park" && p.branch === "pretoria-cbd")) &&
          p.priceZAR <= price * 1_000_000,
      );
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: matched.length
            ? `I found ${matched.length} matching listing${matched.length > 1 ? "s" : ""}. Tap any card to view the full property, or ask me to book a viewing.`
            : "I couldn't find an exact match. Let me capture your requirements and a Primo agent will reach out with alerts.",
          cards: matched.slice(0, 3).map((p) => p.id),
        },
      ]);
      if (consent) {
        addLead({
          source: "chatbot",
          serviceLine: "sales",
          branch: loc === "ballito" ? "ballito" : "menlo-park",
          name: "Chatbot visitor",
          message: text,
          consent: { popia: true, marketing: false, capturedAt: new Date().toISOString() },
        });
      }
      return;
    }
    if (/manage|landlord|rental portfolio|body corporate|scheme|sectional/.test(t)) {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text:
            "Property management and community-scheme administration are our recurring-revenue backbone. I can capture your portfolio details and route you to the right branch — start the intake at /manage or /schemes.",
        },
      ]);
      if (consent) {
        addLead({
          source: "chatbot",
          serviceLine: /scheme|sectional|body/.test(t) ? "community-scheme" : "management",
          branch: "menlo-park",
          name: "Chatbot visitor",
          message: text,
          consent: { popia: true, marketing: false, capturedAt: new Date().toISOString() },
        });
      }
      return;
    }
    if (/attorney|conveyanc|transfer|bond/.test(t)) {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text:
            "I can connect you with a vetted conveyancing attorney from our panel and give you an indicative transfer-cost estimate. Head to /connect-attorney to start.",
        },
      ]);
      return;
    }
    if (/book|viewing|valuation|appointment/.test(t)) {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: "You can book a viewing, valuation, or landlord consultation at /book — branch-aware based on the property.",
        },
      ]);
      return;
    }
    setMessages((m) => [
      ...m,
      {
        role: "assistant",
        text:
          "I don't want to give you legal or financial advice on that. Let me route this to the right Primo team member — could you share your name and email, or head to /contact?",
      },
    ]);
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
        {!open && (
          <>
            <div className="hidden max-w-xs animate-[reveal-up_500ms_var(--ease-out-expo)_both] rounded-2xl bg-surface px-4 py-3 text-sm font-medium leading-snug shadow-2xl ring-1 ring-border md:block">
              <span className="mono-eyebrow mb-1 block !text-[9px]">Primo Assistant</span>
              Looking for a 3-bed in Ballito under R4m? Ask me.
            </div>
            <button
              onClick={() => setOpen(true)}
              className="grid size-14 place-items-center rounded-full bg-accent text-accent-foreground shadow-2xl transition-transform hover:scale-105 active:scale-95"
              aria-label="Open Primo Assistant"
            >
              <MessageCircle className="size-6" />
            </button>
          </>
        )}
      </div>
      {open && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[min(600px,calc(100vh-3rem))] w-[min(400px,calc(100vw-3rem))] flex-col bg-surface shadow-2xl ring-1 ring-border">
          <header className="flex items-center justify-between border-b border-border bg-foreground px-4 py-3 text-background">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-accent" />
              <div>
                <div className="text-sm font-semibold">Primo Assistant</div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-background/60">
                  AI · POPIA consent-aware
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close">
              <X className="size-4" />
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : ""}>
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] bg-accent px-3 py-2 text-sm text-accent-foreground"
                      : "max-w-[90%] bg-muted px-3 py-2 text-sm"
                  }
                >
                  {m.text}
                </div>
                {m.role === "assistant" && m.cards && m.cards.length > 0 && (
                  <div className="mt-2 space-y-2">
                    {m.cards.map((id) => {
                      const p = properties.find((x) => x.id === id);
                      if (!p) return null;
                      return (
                        <Link
                          key={id}
                          to="/properties/$id"
                          params={{ id }}
                          onClick={() => setOpen(false)}
                          className="flex gap-3 border border-border bg-background p-2 hover:border-accent"
                        >
                          <div
                            className="size-14 shrink-0"
                            style={{ background: p.gradient }}
                          />
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold">{p.title}</div>
                            <div className="truncate text-[10px] text-muted-foreground">{p.suburb}</div>
                            <div className="text-xs font-mono text-accent">{formatZAR(p.priceZAR)}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            {messages.length === 1 && (
              <div className="space-y-1.5 pt-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="w-full border border-border bg-background px-3 py-2 text-left text-xs text-foreground hover:border-accent hover:text-accent"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-border px-4 py-2">
            <label className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="accent-accent"
              />
              I consent to Primo storing my enquiry under POPIA (opt-out anytime).
            </label>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-border p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a property, service, or booking…"
              className="flex-1 border-none bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="grid size-8 place-items-center bg-accent text-accent-foreground"
              aria-label="Send"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
