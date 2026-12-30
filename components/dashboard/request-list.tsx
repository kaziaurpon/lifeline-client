"use client";
import { useState } from "react";
import type { DonationRequest, Status } from "@/lib/types";
import { Dialog } from "./dialog";
import { Empty, formatDate, formatTime } from "../ui";

export function RequestList({ items, total, page, pageSize, status, onPage, onStatus, onView, onEdit, onDelete, onFinish, busy = false }: {
  items: DonationRequest[];
  total: number;
  page: number;
  pageSize: number;
  status: Status | "";
  onPage: (page: number) => void;
  onStatus: (status: Status | "") => void;
  onView: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onFinish?: (id: string, status: "done" | "canceled") => void;
  busy?: boolean;
}) {
  const [deleting, setDeleting] = useState<string | null>(null);
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return <section className="surface">
    <div className="section-heading">
      <h2>Donation requests</h2>
      <label>Status
        <select value={status} onChange={e => onStatus(e.target.value as Status | "")}>
          <option value="">All statuses</option>
          {(["pending", "inprogress", "done", "canceled"] as const).map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </label>
    </div>
    {items.length === 0 ? <Empty title="No requests">There are no requests for this view.</Empty> :
      <div className="table-scroll"><table>
        <thead><tr><th>Recipient</th><th>Location</th><th>Date and time</th><th>Blood group</th><th>Status</th><th>Donor</th><th>Actions</th></tr></thead>
        <tbody>{items.map(r => <tr key={r.id}>
          <td>{r.recipientName}</td><td>{r.upazila}, {r.district}</td>
          <td>{formatDate(r.date)} · {formatTime(r.time)}</td><td>{r.bloodGroup}</td><td>{r.status}</td>
          <td>{r.status === "inprogress" ? <>{r.donorName}<br />{r.donorEmail}</> : "—"}</td>
          <td><div className="tabs">
            <button disabled={busy} onClick={() => onView(r.id)}>View</button>
            {onEdit && <button disabled={busy} onClick={() => onEdit(r.id)}>Edit</button>}
            {onDelete && <button disabled={busy} onClick={() => setDeleting(r.id)}>Delete</button>}
            {r.status === "inprogress" && onFinish && <>
              <button disabled={busy} onClick={() => onFinish(r.id, "done")}>Done</button>
              <button disabled={busy} onClick={() => onFinish(r.id, "canceled")}>Cancel</button>
            </>}
          </div></td>
        </tr>)}</tbody>
      </table></div>}
    <div className="pagination">
      <button disabled={busy || page <= 1} onClick={() => onPage(page - 1)}>Previous</button>
      <span>Page {page} of {pages}</span>
      <button disabled={busy || page >= pages} onClick={() => onPage(page + 1)}>Next</button>
    </div>
    {deleting && onDelete && <Dialog title="Delete donation request?" close={() => setDeleting(null)}>
      <p>This request will be permanently removed.</p>
      <div className="tabs">
        <button onClick={() => setDeleting(null)}>Keep request</button>
        <button className="btn primary" disabled={busy} onClick={() => { const id = deleting; setDeleting(null); onDelete(id); }}>Delete request</button>
      </div>
    </Dialog>}
  </section>;
}
