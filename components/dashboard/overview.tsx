"use client";
import { useState } from "react";
import { Droplet, Users, Wallet } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useLoad } from "./requests";

type Point = { label: string; count: number };
type Stats = { donors: number; totalRequests: number; funding: number; daily: Point[]; weekly: Point[]; monthly: Point[] };

export function Overview() {
  const { data, error } = useLoad<Stats>("/stats");
  const [range, setRange] = useState<"daily" | "weekly" | "monthly">("daily");
  if (!data) return <p>{error || "Loading…"}</p>;
  const cards = [
    { Icon: Users, value: data.donors, title: "Total donors" },
    { Icon: Wallet, value: "৳" + data.funding.toLocaleString("en-BD"), title: "Total funding" },
    { Icon: Droplet, value: data.totalRequests, title: "Donation requests" },
  ];
  return (
    <>
      <div className="stats-grid">
        {cards.map(({ Icon, value, title }) => (
          <div className="stat surface" key={title}><Icon size={22} /><strong>{value}</strong><span>{title}</span></div>
        ))}
      </div>
      <div className="surface chart" style={{ marginTop: 20 }}>
        <h2>Donation requests</h2>
        <div className="table-actions">
          {(["daily", "weekly", "monthly"] as const).map((r) => (
            <button key={r} aria-pressed={range === r} style={range === r ? { fontWeight: 800, textDecoration: "underline" } : undefined} onClick={() => setRange(r)}>{r}</button>
          ))}
        </div>
        {data[range].length === 0 ? <p>No requests yet.</p> : (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data[range]}>
              <XAxis dataKey="label" fontSize={12} /><YAxis allowDecimals={false} width={30} fontSize={12} /><Tooltip />
              <Bar dataKey="count" name="Requests" fill="#982d3b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </>
  );
}
