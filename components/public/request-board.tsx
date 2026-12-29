"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, CalendarDays, Clock, Droplet } from "lucide-react";
import { Empty, formatDate, formatTime } from "../ui";
import { Badge } from "../ui/badge";
import type { DonationRequest } from "@/lib/types";
type PublicRequest = Pick<
  DonationRequest,
  | "id"
  | "recipientName"
  | "district"
  | "upazila"
  | "bloodGroup"
  | "date"
  | "time"
>;
export function RequestCards({
  demoRequests,
}: {
  demoRequests: DonationRequest[];
}) {
  const [items, setItems] = useState<PublicRequest[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [demo, setDemo] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    fetch("/api/requests")
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((d) => {
        if (!active) return;
        setItems(d.items);
        setDemo(d.demo);
        setState("ready");
      })
      .catch(() => { if (active) setState("error"); });
    return () => { active = false; };
  }, [attempt]);
  const visibleItems = demo
    ? demoRequests.filter((r) => r.status === "pending")
    : items;
  return (
    <main className="wrap page">
      <div className="eyebrow">
        <span className="eyebrow-line" /> COMMUNITY BOARD
      </div>
      <h1>Donation requests</h1>
      <p className="lead">
        Explore pending requests from the Lifeline community.
      </p>
      {demo && <div className="notice">Showing fictional demo requests.</div>}
      {state === "loading" ? (
        <div className="cards-grid" role="status" aria-label="Loading donation requests">
          {[1, 2, 3].map((n) => (
            <div className="skeleton" key={n} />
          ))}
        </div>
      ) : state === "error" ? (
        <Empty title="Requests unavailable">
          <p>Please try again.</p>
          <button className="btn secondary" onClick={() => {
            setState("loading");
            setAttempt(value => value + 1);
          }}>Retry</button>
        </Empty>
      ) : visibleItems.length === 0 ? (
        <Empty title="No pending requests">Check back for new requests.</Empty>
      ) : (
        <div className="cards-grid">
          {visibleItems.map((r) => (
            <article className="request-card" key={r.id}>
              <div className="card-top">
                <Badge className="blood-badge">
                  <Droplet size={16} /> {r.bloodGroup}
                </Badge>
                <span className="status">Pending</span>
              </div>
              <h2>{r.recipientName}</h2>
              <div className="meta">
                <MapPin size={17} />
                {r.upazila}, {r.district}
              </div>
              <div className="meta">
                <CalendarDays size={17} />
                {formatDate(r.date)}
              </div>
              <div className="meta">
                <Clock size={17} />
                {formatTime(r.time)}
              </div>
              <Link
                className="btn secondary"
                href={"/requests/" + encodeURIComponent(r.id)}
              >
                View request <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
