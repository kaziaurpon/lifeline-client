"use client";
import Link from "next/link";
import { Dialog } from "./dialog";
import { formatDate, formatTime } from "../ui";
import type { DonationRequest, Status } from "@/lib/types";
import { useState } from "react";
export function RequestTable({
  rows,
  onStatus,
  onDelete,
  manage = true,
}: {
  rows: DonationRequest[];
  onStatus: (id: string, s: Status) => void;
  onDelete: (id: string) => void;
  manage?: boolean;
}) {
  const [del, setDel] = useState<string | null>(null);
  return (
    <>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Recipient</th>
              <th>Location</th>
              <th>Date & time</th>
              <th>Blood</th>
              <th>Status</th>
              <th>Donor</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.recipientName}</td>
                <td>
                  {r.upazila}, {r.district}
                </td>
                <td>
                  {formatDate(r.date)}
                  <br />
                  {formatTime(r.time)}
                </td>
                <td>
                  <span className="blood-badge">{r.bloodGroup}</span>
                </td>
                <td>
                  <span className="status">{r.status}</span>
                </td>
                <td>
                  {r.status === "inprogress" ? (
                    <>
                      {r.donorName}
                      <br />
                      {r.donorEmail}
                    </>
                  ) : (
                    "—"
                  )}
                </td>
                <td>
                  <div className="table-actions">
                    <Link href={"/requests/" + r.id}>View</Link>
                    {r.status === "inprogress" && (
                      <>
                        <button onClick={() => onStatus(r.id, "done")}>
                          Done
                        </button>
                        <button onClick={() => onStatus(r.id, "canceled")}>
                          Cancel
                        </button>
                      </>
                    )}
                    {manage && (
                      <>
                        <Link href={"/dashboard/edit/" + r.id}>Edit</Link>
                        <button onClick={() => setDel(r.id)}>Delete</button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {del && (
        <Dialog title="Delete request?" close={() => setDel(null)}>
          <p>This removes the request from the demo workspace.</p>
          <div className="hero-actions">
            <button
              className="btn primary"
              onClick={() => {
                onDelete(del);
                setDel(null);
              }}
            >
              Delete request
            </button>
            <button className="btn secondary" onClick={() => setDel(null)}>
              Keep request
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}
