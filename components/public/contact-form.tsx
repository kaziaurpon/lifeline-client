"use client";
import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Toast } from "../ui";
export function ContactForm() {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    try {
      const data = Object.fromEntries(new FormData(form));
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!r.ok) throw Error();
      form.reset();
      setMsg("Message received. Thank you.");
    } catch {
      setMsg("Could not send your message. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="form-grid" onSubmit={submit}>
      <label>
        Name
        <input name="name" required placeholder="Your name" />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          required
          placeholder="you@example.com"
        />
      </label>
      <label className="full">
        Message
        <textarea
          name="message"
          required
          minLength={10}
          placeholder="How can we help?"
          rows={3}
        />
      </label>
      <div className="full">
        <button className="btn primary" disabled={busy}>
          {busy ? "Sending…" : "Send message"} <Send size={16} />
        </button>
      </div>
      <Toast message={msg} />
    </form>
  );
}
