"use client";
import { useState, type ComponentProps } from "react";
import Link from "next/link";
import { ArrowRight, Droplet, Users, Wallet, Plus, Heart, UserRound, Sparkles } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { RequestList, useLoad } from "./requests";

type Point = { label: string; count: number };
type Stats = { donors: number; totalRequests: number; funding: number; daily: Point[]; weekly: Point[]; monthly: Point[] };
type User = ComponentProps<typeof RequestList>["user"];

export function Overview({ user }: { user: User }) {
  const { data, error } = useLoad<Stats>("/stats");
  const [range, setRange] = useState<"daily" | "weekly" | "monthly">("daily");
  const cards = data && [
    { Icon: Users, value: data.donors.toLocaleString(), title: "Community donors", tone: "rose" },
    { Icon: Wallet, value: "৳" + data.funding.toLocaleString("en-BD"), title: "Community funding", tone: "mint" },
    { Icon: Droplet, value: data.totalRequests.toLocaleString(), title: "Donation requests", tone: "lavender" },
  ];
  const actions = [
    { href: "/dashboard/all-blood-donation-request", title: "Browse requests", description: "Manage community requests", Icon: Heart },
    { href: "/dashboard/profile", title: "Update profile", description: "Keep your details up to date", Icon: UserRound },
  ];
  return <div className="staff-workspace">
    <div className="donor-welcome">
      <div><div className="dashboard-kicker">Your dashboard</div>
        <h1>Welcome, {user.name.split(" ")[0]} <Sparkles className="staff-greeting-icon" size={23} /></h1>
        <p>Here’s what’s happening in your blood donation community.</p>
      </div>
      <Link className="btn primary" href="/dashboard/create-donation-request"><Plus size={18} /> New request</Link>
    </div>
    {cards ? <div className="staff-stats">{cards.map(({ Icon, value, title, tone }) =>
      <div className="staff-stat" key={title}><span className={"staff-stat-icon " + tone}><Icon size={23} /></span>
        <div><strong>{value}</strong><span>{title}</span></div>
      </div>)}</div> : <p>{error || "Loading statistics…"}</p>}
    <div className="donor-panels">
      <section className="donor-activity"><RequestList user={user} scope="all" preview /></section>
      <aside className="donor-actions">
        <div className="dashboard-kicker">Quick actions</div><h2>Make a difference</h2>
        {actions.map(({ href, title, description, Icon }) => <Link href={href} key={href}>
          <span className="donor-action-icon"><Icon size={19} /></span>
          <span><strong>{title}</strong><small>{description}</small></span><ArrowRight size={16} />
        </Link>)}
        <div className="staff-note"><Sparkles size={18} /><span>One donation can help save up to <strong>three lives.</strong></span></div>
      </aside>
    </div>
    <section className="staff-chart">
      <div className="recent-heading"><div><div className="dashboard-kicker">Community activity</div><h2>Donation requests</h2></div>
        <div className="tabs">{(["daily", "weekly", "monthly"] as const).map(r =>
          <button key={r} className={range === r ? "selected" : ""} aria-pressed={range === r} onClick={() => setRange(r)}>{r}</button>)}</div>
      </div>
      {data && (data[range].length === 0 ? <p>No requests yet.</p> :
        <ResponsiveContainer width="100%" height={260}><BarChart data={data[range]}>
          <XAxis dataKey="label" fontSize={12} /><YAxis allowDecimals={false} width={30} fontSize={12} /><Tooltip />
          <Bar dataKey="count" name="Requests" fill="#982d3b" radius={[4, 4, 0, 0]} />
        </BarChart></ResponsiveContainer>)}
    </section>
  </div>;
}
