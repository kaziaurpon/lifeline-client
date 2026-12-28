"use client";
import { useState, type FormEvent } from "react";
import { Wallet } from "lucide-react";
import { Dialog } from "../dashboard/dialog";
import { formatDate, Toast } from "../ui";
import type { DemoFund, DemoUser } from "@/lib/types";

export function Funding({user, funds, saveFunds}: {
  user: DemoUser;
  funds: DemoFund[];
  saveFunds: (funds: DemoFund[]) => void;
}) {
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [notice, setNotice] = useState("");
  const sorted = [...funds].sort((a,b) => b.date.localeCompare(a.date));
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = Number(amount);
    if (!Number.isFinite(value) || value < 1 || value > 100000) return;
    const now = new Date();
    const date = [now.getFullYear(), String(now.getMonth()+1).padStart(2,"0"), String(now.getDate()).padStart(2,"0")].join("-");
    saveFunds([{id: "F-"+now.getTime(), name:user.name, amount:value, date}, ...funds]);
    setOpen(false);
    setAmount("");
    setPage(0);
    setNotice("Demo contribution saved locally.");
  }
  return <main className="wrap page">
    <div className="section-heading">
      <div><div className="eyebrow"><span className="eyebrow-line"/> COMMUNITY SUPPORT</div><h1>Funding</h1></div>
      <button className="btn primary" onClick={() => setOpen(true)}><Wallet size={17}/> Give Fund</button>
    </div>
    <p className="lead">Community contributions support the Lifeline network.</p>
    <div className="notice">Demo funding records · No payment is collected.</div>
    <div className="table-scroll"><table>
      <thead><tr><th>Contributor</th><th>Amount</th><th>Date</th></tr></thead>
      <tbody>{sorted.slice(page*5,page*5+5).map(f=><tr key={f.id}>
        <td>{f.name}</td><td>BDT {f.amount.toLocaleString("en")}</td><td>{formatDate(f.date)}</td>
      </tr>)}</tbody>
    </table></div>
    <div className="pagination">
      <button disabled={page===0} onClick={()=>setPage(page-1)}>Previous</button>
      <span>Page {page+1} of {Math.max(1,Math.ceil(sorted.length/5))}</span>
      <button disabled={(page+1)*5>=sorted.length} onClick={()=>setPage(page+1)}>Next</button>
    </div>
    {open && <Dialog title="Demo contribution" close={()=>setOpen(false)}>
      <p>This records a local example. Stripe Checkout is not connected and no money will move.</p>
      <form className="form-grid" onSubmit={submit}>
        <label className="full">Contributor<input value={user.name} readOnly/></label>
        <label className="full">Amount in BDT<input type="number" min="1" max="100000" step="0.01" required value={amount} onChange={e=>setAmount(e.target.value)}/></label>
        <button className="btn primary full">Save demo contribution</button>
      </form>
    </Dialog>}
    <Toast message={notice}/>
  </main>;
}
