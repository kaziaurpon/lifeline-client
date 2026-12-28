"use client";
import { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import type { DemoUser } from "@/lib/types";
const demoPeople: DemoUser[] = [
  {
    name: "Farhan Ahmed",
    email: "farhan@example.com",
    district: "Dhaka",
    upazila: "Dhamrai",
    bloodGroup: "A+",
    role: "donor",
    status: "active",
  },
  {
    name: "Sadia Rahman",
    email: "sadia@example.com",
    district: "Chattogram",
    upazila: "Patiya",
    bloodGroup: "O-",
    role: "volunteer",
    status: "active",
  },
  {
    name: "Nabila Islam",
    email: "nabila@example.com",
    district: "Rajshahi",
    upazila: "Paba",
    bloodGroup: "B+",
    role: "admin",
    status: "active",
  },
  {
    name: "Rafi Karim",
    email: "rafi@example.com",
    district: "Dhaka",
    upazila: "Dhamrai",
    bloodGroup: "AB+",
    role: "donor",
    status: "blocked",
  },
];
export function UsersPanel() {
  const [people, setPeople] = useState(demoPeople);
  const [filter, setFilter] = useState("");
  const [menu, setMenu] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const filtered = people.filter((p) => !filter || p.status === filter);
  function change(email: string, patch: Partial<DemoUser>) {
    setPeople((ps) =>
      ps.map((p) => (p.email === email ? { ...p, ...patch } : p)),
    );
    setMenu(null);
  }
  return (
    <>
      <h1>All users</h1>
      <label className="filter">
        Status
        <select
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(0);
          }}
        >
          <option value="">All</option>
          <option>active</option>
          <option>blocked</option>
        </select>
      </label>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(page * 5, page * 5 + 5).map((p) => (
              <tr key={p.email}>
                <td>{p.name}</td>
                <td>{p.email}</td>
                <td>{p.role}</td>
                <td>{p.status}</td>
                <td>
                  <button
                    className="icon-button"
                    aria-label={"Actions for " + p.name}
                    onClick={() => setMenu(menu === p.email ? null : p.email)}
                  >
                    <MoreHorizontal size={19} />
                  </button>
                  {menu === p.email && (
                    <div className="menu-list">
                      <button
                        onClick={() =>
                          change(p.email, {
                            status:
                              p.status === "active" ? "blocked" : "active",
                          })
                        }
                      >
                        {p.status === "active" ? "Block" : "Unblock"}
                      </button>
                      {p.role === "donor" && (
                        <button
                          onClick={() => change(p.email, { role: "volunteer" })}
                        >
                          Make Volunteer
                        </button>
                      )}
                      {p.role !== "admin" && (
                        <button
                          onClick={() => change(p.email, { role: "admin" })}
                        >
                          Make Admin
                        </button>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pagination">
        <button disabled={!page} onClick={() => setPage(page - 1)}>
          Previous
        </button>
        <span>Page {page + 1}</span>
        <button
          disabled={(page + 1) * 5 >= filtered.length}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
}
