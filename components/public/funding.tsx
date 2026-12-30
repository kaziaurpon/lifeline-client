"use client";
import { useEffect, useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { Toast } from "../ui";
import { Pager, useLoad } from "../dashboard/requests";
import { Dialog } from "../dashboard/dialog";
import { Check, Heart, Plus, Wallet } from "lucide-react";

type Fund = { id: string; name: string; amount: number; date: string };

export function Funding({ dashboard = false }: { dashboard?: boolean }) {
  const [page, setPage] = useState(1);
  const [amount, setAmount] = useState("100");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const { data, error, load } = useLoad<{ items: Fund[]; total: number; totalAmount: number }>("/funding?page=" + page);

  // Stripe sends the person back with ?session_id=...
  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get("session_id");
    if (!sessionId) return;
    api("/funding/confirm", "POST", { sessionId })
      .then(() => {
        window.history.replaceState(null, "", window.location.pathname);
        setShowSuccess(true);
        load();
      })
      .catch((e: Error) => setMessage("Could not confirm payment: " + e.message));
  }, [load]);

  useEffect(() => {
    if (!showSuccess) return;
    const timer = window.setTimeout(() => setShowSuccess(false), 4000);
    return () => window.clearTimeout(timer);
  }, [showSuccess]);

  async function give(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const { url } = await api<{ url: string }>("/funding/checkout", "POST", { amount, returnPage: dashboard ? "dashboard" : "public" });
      window.location.assign(url);
    } catch (err) {
      setMessage("Could not start payment: " + (err as Error).message);
      setBusy(false);
    }
  }
  return (
    <div className="funding-workspace">
      <div className="funding-heading">
        <div>
          <div className="dashboard-kicker">Small gifts, big impact</div>
          <h1>Community funding</h1>
          <p>Every contribution helps keep lifesaving work moving.</p>
        </div>
        <button className="btn primary" onClick={() => setShowForm(true)}><Plus size={18} /> Give a fund</button>
      </div>
      <div className="funding-highlight">
        <span className="funding-icon"><Wallet size={25} /></span>
        <div>
          <span>Total community funding</span>
          <strong>{typeof data?.totalAmount === "number" ? "৳" + data.totalAmount.toLocaleString("en-BD") : "—"}</strong>
        </div>
      </div>
      <section className="funding-records">
        <div className="recent-heading">
          <div><div className="dashboard-kicker">Community generosity</div><h2>Recent contributions</h2></div>
          {data && <span className="funding-count">{data.total} contributions</span>}
        </div>
        {!data ? <p>{error || "Loading…"}</p> : data.items.length === 0 ? <p>No contributions yet.</p> : (
          <div className="table-scroll">
            <table>
              <thead><tr><th>Contributor</th><th>Amount</th><th>Date</th></tr></thead>
              <tbody>{data.items.map((f) => (
                <tr key={f.id}><td><span className="funding-person"><span className="funding-avatar">{f.name.split(" ").filter(Boolean).slice(0, 2).map(part => part[0]).join("").toUpperCase()}</span><strong>{f.name}</strong></span></td><td>৳{f.amount.toLocaleString("en-BD")}</td><td>{new Date(f.date).toLocaleDateString("en-GB")}</td></tr>
              ))}</tbody>
            </table>
          </div>
        )}
        {data && <Pager page={page} pages={Math.max(1, Math.ceil(data.total / 10))} setPage={setPage} />}
      </section>
      {showForm && <Dialog title="Give a fund" close={() => setShowForm(false)}>
      <form className="form-grid" onSubmit={give}>
        <label className="full">Amount (৳100 to ৳10,000)
          <input type="number" min={100} max={10000} step={1} required value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <button className="btn primary full" disabled={busy}>{busy ? "Opening checkout…" : "Continue to checkout"}</button>
      </form>
      </Dialog>}
      {showSuccess && (
        <div className="payment-success-wrap">
          <div className="payment-success-card" role="status" aria-live="polite">
            <div className="payment-success-icon"><Check size={25} strokeWidth={2.5} /></div>
            <div>
              <h2>Payment successful</h2>
              <p>Thank you for supporting Lifeline.</p>
            </div>
            <Heart className="payment-success-heart" size={19} aria-hidden="true" />
          </div>
        </div>
      )}
      <Toast message={message} />
    </div>
  );
}
