"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { Toast } from "../ui";
import { Pager, useLoad } from "./requests";

type Row = { id: string; name: string; email: string; image?: string; role: string; status: string };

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
    <>
      <h1>All users</h1>
      <label>Filter by status{" "}
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All</option><option>active</option><option>blocked</option>
        </select>
      </label>
      {!data ? <p>{error || "Loading…"}</p> : (
        <div className="table-scroll">
          <table>
            <thead><tr>{["Avatar", "Email", "Name", "Role", "Status", "Actions"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
            <tbody>{data.items.map((u) => (
              <tr key={u.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <td>{u.image ? <img src={u.image} alt="" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /> : u.name[0]}</td>
                <td>{u.email}</td><td>{u.name}</td><td>{u.role}</td><td>{u.status}</td>
                <td>
                  <details>
                    <summary aria-label={"Actions for " + u.name}>⋮</summary>
                    <div className="table-actions">
                      {u.status === "active"
                        ? <button onClick={() => act(u.id, "block")}>Block</button>
                        : <button onClick={() => act(u.id, "unblock")}>Unblock</button>}
                      {u.role === "donor" && <button onClick={() => act(u.id, "volunteer")}>Make volunteer</button>}
                      {u.role !== "admin" && <button onClick={() => act(u.id, "admin")}>Make admin</button>}
                    </div>
                  </details>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
      {data && <Pager page={page} pages={Math.max(1, Math.ceil(data.total / 10))} setPage={setPage} />}
      <Toast message={message} />
    </>
  );
}
