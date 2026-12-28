"use client";
import { useState, type FormEvent } from "react";
import { Send, MessageCircle, X } from "lucide-react";
export function Chat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    { from: "you" | "guide"; text: string }[]
  >([]);
  const [busy, setBusy] = useState(false);
  async function send(e: FormEvent) {
    e.preventDefault();
    if (!input.trim() || busy) return;
    const q = input.trim();
    setInput("");
    setMessages((m) => [...m, { from: "you", text: q }]);
    setBusy(true);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q }),
      });
      if (!r.ok) throw Error();
      const data = await r.json();
      setMessages((m) => [...m, { from: "guide", text: data.answer }]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          from: "guide",
          text: "The guide is unavailable right now. Please consult a healthcare professional for personal medical advice.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="chat-wrap">
      {open && (
        <section className="chat-panel" aria-label="Donor guide">
          <div className="chat-head">
            <strong>Donor guide</strong>
            <button aria-label="Close guide" onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </div>
          <div className="chat-messages">
            <p>
              Ask about donation preparation, eligibility or aftercare. Consult
              a healthcare professional for personal advice.
            </p>
            {messages.map((m, i) => (
              <p className={m.from} key={i}>
                {m.text}
              </p>
            ))}
          </div>
          <form onSubmit={send}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              placeholder="Ask the guide…"
              aria-label="Your question"
            />
            <button disabled={busy} aria-label="Send">
              <Send size={17} />
            </button>
          </form>
        </section>
      )}
      <button
        className="chat-trigger"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close donor guide" : "Open donor guide"}
      >
        {open ? <X size={21} /> : <MessageCircle size={21} />}
      </button>
    </div>
  );
}
