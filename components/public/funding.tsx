"use client";
import { useEffect, useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { Toast } from "../ui";
import { Pager, useLoad } from "../dashboard/requests";

type Fund = { id: string; name: string; amount: number; date: string };

export function Funding() {
  const [page, setPage] = useState(1);
  const [amount, setAmount] = useState("100");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const { data, error, load } = useLoad<{ items: Fund[]; total: number }>("/funding?page=" + page);

  // Stripe sends the person back with ?session_id=...
  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get("session_id");
    if (!sessionId) return;
    api("/funding/confirm", "POST", { sessionId })
      .then(() => {
        window.history.replaceState(null, "", "/funding");
        setMessage("Thank you. Your fund was saved.");
        load();
      })
      .catch((e: Error) => setMessage("Could not confirm payment: " + e.message));
  }, [load]);

  async function give(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const { url } = await api<{ url: string }>("/funding/checkout", "POST", { amount });
      window.location.assign(url);
    } catch (err) {
      setMessage("Could not start payment: " + (err as Error).message);
      setBusy(false);
    }
  }
  return (
    <>
      <h1>Funding</h1>
      <form className="form-grid" onSubmit={give}>
        <label className="full">Amount (৳100 to ৳10,000)
          <input type="number" min={100} max={10000} step={1} required value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <button className="btn primary full" disabled={busy}>Give Fund</button>
      </form>
      {!data ? <p>{error || "Loading…"}</p> : data.items.length === 0 ? <p>No funds yet.</p> : (
        <div className="table-scroll" style={{ marginTop: 20 }}>
          <table>
            <thead><tr><th>Name</th><th>Amount</th><th>Date</th></tr></thead>
            <tbody>{data.items.map((f) => (
              <tr key={f.id}><td>{f.name}</td><td>৳{f.amount.toLocaleString("en-BD")}</td><td>{new Date(f.date).toLocaleDateString("en-GB")}</td></tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {data && <Pager page={page} pages={Math.max(1, Math.ceil(data.total / 10))} setPage={setPage} />}
      <Toast message={message} />
    </>
  );
}
