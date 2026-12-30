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

function useLoad<T>(path: string) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState("");
  const load = useCallback(() => {
    api<T>(path).then(setData).catch((e: Error) => setError(e.message));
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

export function MyRequests() {
  const { data, error, load } = useLoad<{ items: DonationRequest[] }>("/requests/mine");
  const [remove, setRemove] = useState("");
  const [message, setMessage] = useState("");
  async function act(path: string, method: string, body?: unknown) {
    try {
      await api(path, method, body);
      setMessage("Updated.");
      load();
    } catch (err) {
      setMessage("Could not update: " + (err as Error).message);
    }
    setRemove("");
  }
  return (
    <>
      <h1>My donation requests</h1>
      <Link className="btn primary" href="/dashboard/create-donation-request">New request</Link>
      {!data ? <p>{error || "Loading…"}</p> : data.items.length === 0 ? <p>No requests yet.</p> : data.items.map((r) => (
        <article className="request-card" key={r.id}>
          <h2>{r.recipientName} · {r.bloodGroup}</h2>
          <p>{r.upazila}, {r.district} · {formatDate(r.date)} · {formatTime(r.time)} · {r.status}</p>
          {r.status === "inprogress" && <p>Donor: {r.donorName} ({r.donorEmail})</p>}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <Link className="btn secondary" href={"/requests/" + r.id}>View</Link>
            <Link className="btn secondary" href={"/dashboard/edit/" + r.id}>Edit</Link>
            <button className="btn secondary" onClick={() => setRemove(r.id)}>Delete</button>
            {r.status === "inprogress" && (["done", "canceled"] as const).map((status) => (
              <button key={status} className="btn secondary" onClick={() => act(`/requests/${r.id}/status`, "PATCH", { status })}>
                {status === "done" ? "Done" : "Cancel"}
              </button>
            ))}
          </div>
        </article>
      ))}
      {remove && (
        <Dialog title="Delete this request?" close={() => setRemove("")}>
          <button className="btn primary" onClick={() => act("/requests/" + remove, "DELETE")}>Yes, delete</button>
        </Dialog>
      )}
      <Toast message={message} />
    </>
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
