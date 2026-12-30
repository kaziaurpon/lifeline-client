"use client";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import type { DonationRequest } from "@/lib/types";
import { BloodSelect, LocationSelect, Toast, formatDate, formatTime } from "../ui";
import { Dialog } from "./dialog";

type User = typeof authClient.$Infer.Session.user;
type Detail = DonationRequest & { canManage: boolean };

export function Private({ children }: { children: (user: User) => React.ReactNode }) {
  const router = useRouter();
  const { data, isPending, error } = authClient.useSession();
  useEffect(() => {
    if (!isPending && !error && !data) router.replace("/login");
  }, [isPending, error, data, router]);
  return <main className="wrap page narrow">{data ? children(data.user) : <p>{error ? "Please reload." : "Loading…"}</p>}</main>;
}

export function useLoad<T>(path: string) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState("");
  const load = useCallback(() => {
    api<T>(path).then((d) => { setData(d); setError(""); }).catch((e: Error) => setError(e.message));
  }, [path]);
  useEffect(load, [load]);
  return { data, error, load };
}

const blank = { recipientName: "", district: "", upazila: "", hospital: "", address: "", bloodGroup: "", date: "", time: "", message: "" };

export function RequestForm({ user, id }: { user: User; id?: string }) {
  if (id) return <EditRequest user={user} id={id} />;
  if (user.status !== "active") return <p>Your account is blocked, so you cannot create requests.</p>;
  return <Fields user={user} initial={blank} />;
}
function EditRequest({ user, id }: { user: User; id: string }) {
  const { data, error } = useLoad<Detail>("/requests/" + id);
  if (!data) return <p>{error || "Loading…"}</p>;
  if (!data.canManage) return <p>You cannot edit this request.</p>;
  return <Fields user={user} initial={data} id={id} />;
}
function Fields({ user, initial, id }: { user: User; initial: typeof blank; id?: string }) {
  const router = useRouter();
  const [f, setF] = useState(initial);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (key: keyof typeof blank) => (value: string) => setF((old) => ({ ...old, [key]: value }));
  const input = (key: keyof typeof blank, label: string, type = "text") => (
    <label className="full">{label}
      <input required type={type} value={f[key]} onChange={(e) => set(key)(e.target.value)} />
    </label>
  );
  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await api(id ? "/requests/" + id : "/requests", id ? "PUT" : "POST", f);
      router.push("/dashboard/my-donation-requests");
    } catch (err) {
      setMessage("Could not save: " + (err as Error).message);
      setBusy(false);
    }
  }
  return (
    <>
      <h1>{id ? "Update donation request" : "Create donation request"}</h1>
      <form className="form-grid" onSubmit={submit}>
        <label className="full">Requester name<input readOnly value={user.name} /></label>
        <label className="full">Requester email<input readOnly value={user.email} /></label>
        {input("recipientName", "Recipient name")}
        <LocationSelect district={f.district} upazila={f.upazila} setDistrict={set("district")} setUpazila={set("upazila")} />
        {input("hospital", "Hospital name")}
        {input("address", "Full address")}
        <label className="full">Blood group<BloodSelect value={f.bloodGroup} onChange={set("bloodGroup")} /></label>
        {input("date", "Donation date", "date")}
        {input("time", "Donation time", "time")}
        <label className="full">Why is blood needed?
          <textarea required minLength={5} rows={4} value={f.message} onChange={(e) => set("message")(e.target.value)} />
        </label>
        <button className="btn primary full" disabled={busy}>{id ? "Update Donation Request" : "Request"}</button>
      </form>
      <Toast message={message} />
    </>
  );
}

type Row = DonationRequest;
export function RequestList({ user, scope }: { user: User; scope: "recent" | "mine" | "all" }) {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const path = scope === "recent" ? "/requests/mine?limit=3"
    : `/requests/${scope}?page=${page}` + (status && `&status=${status}`);
  const { data, error, load } = useLoad<{ items: Row[]; total: number }>(path);
  const [remove, setRemove] = useState("");
  const [message, setMessage] = useState("");
  // Volunteers on the All Requests page may only change the status.
  const fullControl = scope !== "all" || user.role === "admin";
  async function act(target: string, method: string, body?: unknown) {
    try {
      await api(target, method, body);
      setMessage("Updated.");
      load();
    } catch (err) {
      setMessage("Could not update: " + (err as Error).message);
    }
    setRemove("");
  }
  if (scope === "recent" && data && data.total === 0) return null;
  const pages = Math.max(1, Math.ceil((data?.total ?? 0) / 10));
  return (
    <>
      {scope === "recent" ? <div className="recent-heading">
        <div><div className="dashboard-kicker">Your activity</div><h2>Your recent requests</h2></div>
        <Link className="dashboard-text-link" href="/dashboard/my-donation-requests">View all →</Link>
      </div> : <h2>{scope === "mine" ? "My donation requests" : "All donation requests"}</h2>}
      {scope !== "recent" && (
        <label>Filter by status{" "}
          <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="">All</option>
            {["pending", "inprogress", "done", "canceled"].map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>
      )}
      {!data ? <p>{error || "Loading…"}</p> : data.items.length === 0 ? <p>No requests found.</p> : (
        <div className="table-scroll">
          <table>
            <thead><tr>{["Recipient", "Location", "Date", "Time", "Group", "Status", "Donor", "Actions"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{data.items.map((r) => (
              <tr key={r.id}>
                <td>{r.recipientName}</td><td>{r.upazila}, {r.district}</td>
                <td>{formatDate(r.date)}</td><td>{formatTime(r.time)}</td>
                <td>{r.bloodGroup}</td><td>{r.status}</td>
                <td>{r.status === "inprogress" ? <>{r.donorName}<br />{r.donorEmail}</> : "—"}</td>
                <td><div className="table-actions">
                  <Link href={"/requests/" + r.id}>View</Link>
                  {fullControl && <Link href={"/dashboard/edit/" + r.id}>Edit</Link>}
                  {fullControl && <button onClick={() => setRemove(r.id)}>Delete</button>}
                  {r.status === "inprogress" && (["done", "canceled"] as const).map((next) => (
                    <button key={next} onClick={() => act(`/requests/${r.id}/status`, "PATCH", { status: next })}>
                      {next === "done" ? "Done" : "Cancel"}
                    </button>
                  ))}
                </div></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {scope !== "recent" && data && <Pager page={page} pages={pages} setPage={setPage} />}
      {remove && (
        <Dialog title="Delete this request?" close={() => setRemove("")}>
          <button className="btn primary" onClick={() => act("/requests/" + remove, "DELETE")}>Yes, delete</button>
        </Dialog>
      )}
      <Toast message={message} />
    </>
  );
}
export function Pager({ page, pages, setPage }: { page: number; pages: number; setPage: (p: number) => void }) {
  return (
    <p className="table-actions">
      <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
      <span>Page {page} of {pages}</span>
      <button disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
    </p>
  );
}

export function RequestDetails({ user, id }: { user: User; id: string }) {
  const { data: r, error, load } = useLoad<Detail>("/requests/" + id);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  if (!r) return <p>{error || "Loading…"}</p>;
  async function donate(e: FormEvent) {
    e.preventDefault();
    try {
      await api(`/requests/${id}/donate`, "POST");
      setMessage("Donation confirmed.");
      load();
    } catch (err) {
      setMessage("Could not donate: " + (err as Error).message);
    }
    setOpen(false);
  }
  const rows = [
    ["Requester", `${r.requesterName} (${r.requesterEmail})`], ["Recipient", r.recipientName],
    ["Location", `${r.upazila}, ${r.district}`], ["Hospital", r.hospital], ["Address", r.address],
    ["Blood group", r.bloodGroup], ["Date", formatDate(r.date)], ["Time", formatTime(r.time)],
    ["Message", r.message], ["Status", r.status],
    ...(r.donorName ? [["Donor", `${r.donorName} (${r.donorEmail})`]] : []),
  ];
  return (
    <>
      <h1>Request details</h1>
      {rows.map(([label, value]) => <p key={label}><strong>{label}:</strong> {value}</p>)}
      {r.status === "pending" && user.status === "active" && <button className="btn primary" onClick={() => setOpen(true)}>Donate</button>}
      {open && (
        <Dialog title="Confirm donation" close={() => setOpen(false)}>
          <form className="form-grid" onSubmit={donate}>
            <label className="full">Donor name<input readOnly value={user.name} /></label>
            <label className="full">Donor email<input readOnly value={user.email} /></label>
            <button className="btn primary full">Confirm</button>
          </form>
        </Dialog>
      )}
      <Toast message={message} />
    </>
  );
}
