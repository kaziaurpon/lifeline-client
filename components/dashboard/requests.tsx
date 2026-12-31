"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import type { DonationRequest } from "@/lib/types";
import { BloodSelect, LocationSelect, Toast, formatDate, formatTime } from "../ui";
import { Dialog } from "./dialog";

type User = typeof authClient.$Infer.Session.user;
type Detail = DonationRequest & { canManage: boolean };

export function Private({ children, requestId }: { children: (user: User) => React.ReactNode; requestId?: string }) {
  const router = useRouter();
  const { data, isPending, error } = authClient.useSession();
  useEffect(() => {
    if (!isPending && !error && !data) router.replace(requestId ? "/login?request=" + encodeURIComponent(requestId) : "/login");
  }, [isPending, error, data, router, requestId]);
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
  const dateInput = useRef<HTMLInputElement>(null);
  const timeInput = useRef<HTMLInputElement>(null);
  const [f, setF] = useState(initial);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (key: keyof typeof blank) => (value: string) => setF((old) => ({ ...old, [key]: value }));
  const openPicker = (input: HTMLInputElement | null, event: MouseEvent<HTMLLabelElement>) => {
    if (!input) return;
    if (typeof input.showPicker === "function") {
      event.preventDefault();
      try {
        input.showPicker();
      } catch {
        input.focus();
      }
      return;
    }
    input.focus();
  };
  const input = (key: keyof typeof blank, label: string, type = "text") => (
    <label className="full">{label}
      <input required type={type} min={type === "date" ? new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString().slice(0, 10) : undefined} value={f[key]} onChange={(e) => set(key)(e.target.value)} />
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
        <label className="full date-time-picker" onClick={(event) => openPicker(dateInput.current, event)}>
          Donation date
          <span className="date-time-control">
            <input ref={dateInput} required type="date" min={new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString().slice(0, 10)} value={f.date} onChange={(e) => set("date")(e.target.value)} />
            <CalendarDays size={18} aria-hidden="true" />
          </span>
        </label>
        <label className="full date-time-picker" onClick={(event) => openPicker(timeInput.current, event)}>
          Donation time
          <span className="date-time-control">
            <input ref={timeInput} required type="time" value={f.time} onChange={(e) => set("time")(e.target.value)} />
            <Clock3 size={18} aria-hidden="true" />
          </span>
        </label>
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
export function RequestList({ user, scope, preview = false }: { user: User; scope: "recent" | "mine" | "all"; preview?: boolean }) {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const path = scope === "recent" ? "/requests/mine?limit=3"
    : `/requests/${scope}?page=${page}` + (status && `&status=${status}`);
  const { data, error, load } = useLoad<{ items: Row[]; total: number }>(path);
  const [remove, setRemove] = useState("");
  const [message, setMessage] = useState("");
  const volunteerStatusControl = user.role === "volunteer" && (scope === "all" || scope === "recent");
  const fullControl = user.role !== "volunteer" && (scope !== "all" || user.role === "admin");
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
    <div className={scope === "all" ? "staff-request-list" : scope === "recent" ? "donor-activity" : undefined}>
      {preview ? <div className="recent-heading"><div><div className="dashboard-kicker">Community</div><h2>Recent requests</h2></div><Link className="dashboard-text-link" href="/dashboard/all-blood-donation-request">View all →</Link></div> : scope === "all" ? <div className="staff-page-heading"><div><div className="dashboard-kicker">Community management</div><h1>All donation requests</h1><p>Manage blood requests across the community.</p></div>{user.role === "admin" && <Link className="btn primary" href="/dashboard/create-donation-request">+ New request</Link>}</div> : scope === "recent" ? <div className="recent-heading">
        <div><div className="dashboard-kicker">Your activity</div><h2>Your recent requests</h2></div>
      </div> : <h2>{scope === "mine" ? "My donation requests" : "All donation requests"}</h2>}
      {scope === "all" && !preview ? <div className="staff-filter-bar"><div className="tabs">{["", "pending", "inprogress", "done", "canceled"].map((v) => <button key={v} className={status === v ? "selected" : ""} onClick={() => { setStatus(v); setPage(1); }}>{({ "": "All", pending: "Pending", inprogress: "In progress", done: "Done", canceled: "Canceled" } as Record<string, string>)[v]}</button>)}</div><span>{data?.total ?? 0} requests</span></div> : scope !== "recent" && !preview && (
        <label>Filter by status{" "}
          <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="">All</option>
            {["pending", "inprogress", "done", "canceled"].map((v) => <option key={v}>{v}</option>)}
          </select>
        </label>
      )}
      {!data ? <p>{error || "Loading…"}</p> : data.items.length === 0 ? <p>No requests found.</p> : (
        <div className="table-scroll request-table">
          <table>
            <thead><tr>{["Recipient", "Location", "Date & time", "Blood", "Status", "Actions"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{(preview ? data.items.slice(0, 3) : data.items).map((r) => (
              <tr key={r.id}>
                <td><strong>{r.recipientName}</strong><small>By {r.requesterName}</small></td><td>{r.upazila}, {r.district}</td>
                <td>{formatDate(r.date)}<small>{formatTime(r.time)}</small></td>
                <td><span className="staff-blood">{r.bloodGroup}</span></td><td><span className={"staff-status " + r.status}>{r.status === "inprogress" ? "In progress" : r.status}</span>{r.status === "inprogress" && <small>{r.donorName || "—"}<br />{r.donorEmail || "—"}</small>}</td>
                <td><div className="table-actions">
                  <Link href={"/requests/" + r.id}>View</Link>
                  {fullControl && <Link href={"/dashboard/edit/" + r.id}>Edit</Link>}
                  {fullControl && <button onClick={() => setRemove(r.id)}>Delete</button>}
                  {volunteerStatusControl ? (
                    <select className="staff-status-select" aria-label={`Status for ${r.recipientName}`}
                      value={r.status}
                      onChange={e => act(`/requests/${r.id}/status`, "PATCH", { status: e.target.value })}>
                      <option value="pending">Pending</option>
                      <option value="inprogress">In progress</option>
                      <option value="done">Done</option>
                      <option value="canceled">Canceled</option>
                    </select>
                  ) : r.status === "inprogress" && (["done", "canceled"] as const).map((next) => (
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
      {scope === "recent" && data && data.items.length > 0 && (
        <div className="recent-requests-footer">
          <Link className="dashboard-text-link" href="/dashboard/my-donation-requests">View my all requests →</Link>
        </div>
      )}
      {scope !== "recent" && !preview && data && <Pager page={page} pages={pages} setPage={setPage} />}
      {remove && (
        <Dialog title="Delete this request?" close={() => setRemove("")}>
          <button className="btn primary" onClick={() => act("/requests/" + remove, "DELETE")}>Yes, delete</button>
        </Dialog>
      )}
      <Toast message={message} />
    </div>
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
  const router = useRouter();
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
  const backHref = user.role === "admin" || user.role === "volunteer"
    ? "/dashboard"
    : r.requesterEmail === user.email
      ? "/dashboard/my-donation-requests"
      : "/donation-requests";
  return (
    <>
      <button className="request-detail-back" type="button" onClick={() => {
        if (window.history.length > 1) router.back();
        else router.push(backHref);
      }}><ArrowLeft size={17} aria-hidden="true" /> Back</button>
      <div className="request-detail-heading">
        <div><div className="dashboard-kicker">Donation request</div><h1>Request details</h1></div>
        <span className="detail-blood">{r.bloodGroup}</span>
      </div>
      <section className="request-detail-grid" aria-label="Request information">
        {rows.filter(([label]) => label !== "Blood group").map(([label, value]) =>
          <div className={"request-detail-card" + (label === "Message" ? " detail-wide" : "")} key={label}>
            <span>{label}</span><strong>{value}</strong>
          </div>)}
      </section>
      {r.status === "pending" && user.status === "active" && r.requesterEmail !== user.email && <button className="btn primary detail-donate" onClick={() => setOpen(true)}>Donate</button>}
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
