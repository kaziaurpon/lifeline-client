"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { Toast } from "../ui";
import { Pager, useLoad } from "./requests";

type Row = { id: string; name: string; email: string; image?: string; bloodGroup?: string; role: string; status: string };

export function AllUsers() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const { data, error, load } = useLoad<{ items: Row[]; total: number }>(`/users?page=${page}` + (status && `&status=${status}`));
  async function act(id: string, action: string) {
    try {
      await api("/users/" + id, "PATCH", { action });
      setMessage("Updated.");
      load();
    } catch (err) {
      setMessage("Could not update: " + (err as Error).message);
    }
  }
  return (
    <section className="staff-users">
      <div className="staff-page-heading"><div><div className="dashboard-kicker">People powering change</div>
        <h1>Community users</h1><p>Manage roles and access for your blood donation community.</p>
      </div></div>
      <div className="staff-filter-bar"><div className="tabs">
        {["", "active", "blocked"].map(v => <button key={v} className={status === v ? "selected" : ""}
          onClick={() => { setStatus(v); setPage(1); }}>{v ? v[0].toUpperCase() + v.slice(1) : "All"}</button>)}
      </div><span>{data?.total ?? 0} people</span></div>
      {!data ? <p>{error || "Loading…"}</p> : data.items.length === 0 ? <p>No users found.</p> : (
        <div className="table-scroll"><table>
          <thead><tr>{["Person", "Blood group", "Role", "Status", "Manage access"].map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{data.items.map(u => <tr key={u.id}>
            <td><div className="staff-person">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {u.image ? <img src={u.image} alt="" /> : <span className="staff-avatar">{u.name.split(" ").filter(Boolean).slice(0, 2).map(n => n[0]).join("").toUpperCase()}</span>}
              <div><strong>{u.name}</strong><small>{u.email}</small></div>
            </div></td>
            <td>{u.bloodGroup ? <span className="staff-blood">{u.bloodGroup}</span> : "—"}</td>
            <td><span className="staff-role">{u.role}</span></td>
            <td><span className={"staff-status " + u.status}>{u.status}</span></td>
            <td><details className="staff-user-menu"><summary aria-label={"Actions for " + u.name}>Manage ▾</summary>
              <div className="table-actions">
                {u.status === "active" ? <button onClick={() => act(u.id, "block")}>Block</button>
                  : <button onClick={() => act(u.id, "unblock")}>Unblock</button>}
                {u.role === "donor" && <button onClick={() => act(u.id, "volunteer")}>Make volunteer</button>}
                {u.role !== "admin" && <button onClick={() => act(u.id, "admin")}>Make admin</button>}
              </div>
            </details></td>
          </tr>)}</tbody>
        </table></div>
      )}
      {data && <Pager page={page} pages={Math.max(1, Math.ceil(data.total / 10))} setPage={setPage} />}
      <Toast message={message} />
    </section>
  );
}
