"use client";
import { useState } from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useReducedMotion } from "framer-motion";
import type { DonationRequest } from "@/lib/types";
export function Charts({ rows }: { rows: DonationRequest[] }) {
  const [period, setPeriod] = useState<"Daily" | "Weekly" | "Monthly">("Daily");
  const now = new Date();
  const buckets = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    if (period === "Daily") d.setDate(d.getDate() - 6 + i);
    else if (period === "Weekly") d.setDate(d.getDate() - (6 - i) * 7);
    else d.setMonth(d.getMonth() - 6 + i);
    const label =
      period === "Monthly"
        ? d.toLocaleDateString("en", { month: "short" })
        : d.toLocaleDateString("en", { month: "short", day: "numeric" });
    const count = rows.filter((r) => {
      const t = new Date(r.date + "T12:00:00");
      if (period === "Monthly")
        return (
          t.getFullYear() === d.getFullYear() && t.getMonth() === d.getMonth()
        );
      const diff =
        Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) -
        Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
      return diff >= 0 && diff < (period === "Weekly" ? 7 : 1) * 86400000;
    }).length;
    return { label, count };
  });
  const reduce = useReducedMotion();
  return (
    <div className="surface chart">
      <div className="section-heading">
        <h2>Donation requests</h2>
        <div className="tabs">
          {(["Daily", "Weekly", "Monthly"] as const).map((p) => (
            <button
              className={p === period ? "selected" : ""}
              key={p}
              onClick={() => setPeriod(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <div className="chart-area">
        <ResponsiveContainer
          width="100%"
          height={210}
          initialDimension={{ width: 600, height: 210 }}
        >
          <BarChart
            data={buckets}
            margin={{ top: 8, right: 8, left: -28, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#ded7ce"
            />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: "#52636a" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 11, fill: "#52636a" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{ borderRadius: 8, border: "1px solid #ded7ce" }}
            />
            <Bar
              dataKey="count"
              name="Requests"
              fill="#a51f38"
              radius={[5, 5, 0, 0]}
              isAnimationActive={!reduce}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
