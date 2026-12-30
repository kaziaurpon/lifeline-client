"use client";
import { useState } from "react";
import type { DonationRequest } from "@/lib/types";
import { Dialog } from "./dialog";
import { formatDate, formatTime } from "../ui";

export function RequestDetails({ request, donor, onDonate, busy = false }: {
  request: DonationRequest;
  donor?: { name: string; email: string };
  onDonate?: () => void;
  busy?: boolean;
}) {
  const [confirm, setConfirm] = useState(false);
  const rows = [
    ["Recipient", request.recipientName],
    ["Location", request.upazila + ", " + request.district],
    ["Hospital", request.hospital],
    ["Address", request.address],
    ["Blood group", request.bloodGroup],
    ["Date", formatDate(request.date)],
    ["Time", formatTime(request.time)],
    ["Status", request.status],
    ["Message", request.message],
  ];
  return <section className="surface">
    <h2>Request details</h2>
    <dl>{rows.map(([label, value]) => <div className="meta" key={label}><dt><strong>{label}</strong></dt><dd>{value}</dd></div>)}</dl>
    {request.status === "pending" && donor && onDonate && <button className="btn primary" onClick={() => setConfirm(true)}>Donate</button>}
    {confirm && donor && onDonate && <Dialog title="Confirm donation" close={() => setConfirm(false)}>
      <div className="form-grid">
        <label>Donor name<input readOnly value={donor.name} /></label>
        <label>Donor email<input readOnly value={donor.email} /></label>
        <button className="btn primary full" disabled={busy} onClick={() => { setConfirm(false); onDonate(); }}>Confirm</button>
      </div>
    </Dialog>}
  </section>;
}
