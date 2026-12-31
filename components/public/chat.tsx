"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Send, X } from "lucide-react";

function GuideMascot({ className = "" }: { className?: string }) {
  return (
    <svg className={`guide-mascot ${className}`} viewBox="0 0 48 54" fill="none" aria-hidden="true">
      <path d="M24 8C20 15 9.5 26 9.5 35.2A14.5 14.5 0 0 0 24 49.7a14.5 14.5 0 0 0 14.5-14.5C38.5 26 28 15 24 8Z" fill="var(--red)" stroke="var(--red-dark)" strokeWidth="1.6" />
      <path d="M24 8V4.5" stroke="var(--white)" strokeWidth="2" strokeLinecap="round" />
      <path d="m24 1.5 1.1 2.2 2.4.4-1.8 1.7.4 2.4L24 7.1l-2.1 1.1.4-2.4-1.8-1.7 2.4-.4L24 1.5Z" fill="#f2c985" />
      <g className="guide-mascot-eyes">
        <ellipse cx="19" cy="31" rx="2.2" ry="3" fill="var(--white)" />
        <ellipse cx="29" cy="31" rx="2.2" ry="3" fill="var(--white)" />
      </g>
      <path d="M20.5 38c1.1 1.4 2.3 2.1 3.5 2.1s2.4-.7 3.5-2.1" stroke="var(--white)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M15 21.5c2.5-2.4 5.5-3.7 9-3.7s6.5 1.3 9 3.7" stroke="#ffffff70" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function Chat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    { from: "you" | "guide"; text: string }[]
  >([]);
  const [busy, setBusy] = useState(false);
  const [mobileObstructed, setMobileObstructed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        if (window.innerWidth >= 640 || open || !triggerRef.current) {
          setMobileObstructed(false);
          return;
        }
        const button = triggerRef.current.getBoundingClientRect();
        const controls = document.querySelectorAll<HTMLElement>(
          'form button[type="submit"], .pagination, .table-actions, .table-scroll button, .table-scroll a, .request-card .btn',
        );
        const overlaps = Array.from(controls).some((control) => {
          const rect = control.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && rect.right > button.left && rect.left < button.right && rect.bottom > button.top && rect.top < button.bottom;
        });
        setMobileObstructed(overlaps);
      });
    };
    const observer = new MutationObserver(update);
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [open]);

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

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div className="chat-wrap" data-obstructed={mobileObstructed && !open}>
      {open && (
        <section className="chat-panel" id="donor-guide-panel" aria-label="Donor guide">
          <div className="chat-head">
            <div className="chat-head-identity">
              <GuideMascot className="chat-head-mascot" />
              <span><strong>Blood donation guide</strong><small>AI guide</small></span>
            </div>
            <button type="button" aria-label="Close guide" onClick={close}>
              <X size={18} />
            </button>
          </div>
          <div className="chat-messages" aria-live="polite">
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
            <button type="submit" disabled={busy} aria-label="Send">
              <Send size={17} />
            </button>
          </form>
        </section>
      )}
      <button
        ref={triggerRef}
        className={`chat-trigger${open ? " is-open" : ""}`}
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close the blood donation guide" : "Ask the blood donation guide"}
        aria-expanded={open}
        aria-controls="donor-guide-panel"
        aria-hidden={mobileObstructed && !open}
        tabIndex={mobileObstructed && !open ? -1 : 0}
      >
        {open ? <X className="chat-close-icon" size={21} aria-hidden="true" /> : <GuideMascot className="chat-launcher-mascot" />}
        <span className="chat-trigger-copy"><strong>{open ? "Close" : "Ask me"}</strong><small>AI guide</small></span>
      </button>
    </div>
  );
}
