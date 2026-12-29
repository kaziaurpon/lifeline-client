"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Wallet } from "lucide-react";
import { Dialog } from "../dashboard/dialog";
import { formatDate, Toast } from "../ui";

export function Funding() {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [records, setRecords] = useState<{ name: string; amount: number; date: string }[]>([]);
  const [total, setTotal] = useState(0);
  const [revision, setRevision] = useState(0);
  const [listError, setListError] = useState(false);
  const completionStarted = useRef(false);
  useEffect(() => {
    let active = true;
    fetch(`/api/funding?page=${page + 1}`, { cache: "no-store" })
      .then(response => {
        if (!response.ok) throw new Error("Funding unavailable");
        return response.json();
      })
      .then(data => {
        if (!active) return;
        setRecords(data.items);
        setTotal(data.total);
        setListError(false);
      })
      .catch(() => { if (active) setListError(true); });
    return () => { active = false; };
  }, [page, revision]);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preview = params.get("preview");
    if (preview === "returned" || preview === "canceled") {
      queueMicrotask(() => setNotice(preview === "returned" ? "Returned from Stripe preview. No funding record was saved." : "Stripe preview canceled."));
      window.history.replaceState(null, "", "/funding");
    }
    const sessionId = params.get("session_id");
    if (!sessionId || completionStarted.current) return;
    completionStarted.current = true;
    fetch("/api/funding/complete", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    }).then(response => {
      if (!response.ok) throw new Error("Recording failed");
      setNotice("Stripe sandbox contribution recorded.");
      setRevision(value => value + 1);
      window.history.replaceState(null, "", "/funding");
    }).catch(() => setNotice("Could not record the sandbox contribution. Check the server and database, then refresh to retry."));
  }, []);
  async function startCheckout(preview: boolean) {
    const value = Number(amount);
    if (!Number.isFinite(value) || value < 1 || value > 10000) return;
    setBusy(true);
    try {
      const response = await fetch(preview ? "/api/funding/preview" : "/api/funding/checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amountMinor: Math.round(value * 100) }),
      });
      const data = await response.json();
      if (!response.ok || !data.url) throw new Error("Checkout unavailable");
      window.location.assign(data.url);
    } catch {
      setNotice(preview ? "Stripe sandbox preview is unavailable." : "Checkout is unavailable. The server needs a working database connection to save contributions.");
      setBusy(false);
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void startCheckout(false);
  }
  return <main className="wrap page">
    <div className="section-heading">
      <div><div className="eyebrow"><span className="eyebrow-line"/> COMMUNITY SUPPORT</div><h1>Funding</h1></div>
      <button className="btn primary" onClick={() => setOpen(true)}><Wallet size={17}/> Give Fund</button>
    </div>
    <p className="lead">Community contributions support the Lifeline network.</p>
    <div className="notice">Stripe sandbox · Contributions use a demo contributor.</div>
    {listError && <p>Funding records are unavailable. Check the server and database configuration.</p>}
    <div className="table-scroll"><table>
      <thead><tr><th>Contributor</th><th>Amount</th><th>Date</th></tr></thead>
      <tbody>{records.map((f, index)=><tr key={`${f.date}-${index}`}>
        <td>{f.name}</td><td>BDT {f.amount.toLocaleString("en")}</td><td>{f.date ? formatDate(f.date.slice(0, 10)) : "—"}</td>
      </tr>)}</tbody>
    </table></div>
    <div className="pagination">
      <button disabled={page===0} onClick={()=>setPage(page-1)}>Previous</button>
      <span>Page {page+1} of {Math.max(1,Math.ceil(total/5))}</span>
      <button disabled={(page+1)*5>=total} onClick={()=>setPage(page+1)}>Next</button>
    </div>
    {open && <Dialog title="Stripe sandbox contribution" close={()=>setOpen(false)}>
      <p>Continue to Stripe Checkout to try a test payment. The full flow saves the contribution after returning.</p>
      <form className="form-grid" onSubmit={submit}>
        <label className="full">Contributor<input value="Lifeline demo contributor" readOnly/></label>
        <label className="full">Amount in BDT<input type="number" min="1" max="10000" step="0.01" required value={amount} onChange={e=>setAmount(e.target.value)}/></label>
        <button className="btn primary full" disabled={busy || listError}>{busy ? "Opening checkout…" : "Continue to Stripe"}</button>
        {listError && <button type="button" className="btn full" disabled={busy || !amount || Number(amount) < 1 || Number(amount) > 10000} onClick={() => void startCheckout(true)}>Preview without saving</button>}
      </form>
    </Dialog>}
    <Toast message={notice} tone={notice.startsWith("Could not") || notice.includes("unavailable") ? "error" : notice.includes("contribution recorded") ? "success" : "info"}/>
  </main>;
}
