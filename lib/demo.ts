"use client";
import { useEffect, useState } from "react";
import initial from "@/data/demo-requests.json";
import type { DonationRequest, DemoUser, DemoRole } from "./types";
const seed = initial as DonationRequest[];
const defaultUser: DemoUser = {
  name: "Farhan Ahmed",
  email: "farhan@example.com",
  district: "Dhaka",
  upazila: "Dhamrai",
  bloodGroup: "A+",
  role: "donor",
  status: "active",
};
export function useDemo() {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [requests, setRequests] = useState<DonationRequest[]>(seed);
  useEffect(() => {
    try {
      const u = localStorage.getItem("lifeline-demo-user"),
        r = localStorage.getItem("lifeline-demo-requests");
      // Restore browser-only demo data after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (u) setUser(JSON.parse(u));
      if (r) setRequests(JSON.parse(r));
    } catch {}
    setReady(true);
  }, []);
  function enter(role: DemoRole = "donor") {
    const u = { ...defaultUser, role };
    setUser(u);
    localStorage.setItem("lifeline-demo-user", JSON.stringify(u));
  }
  function leave() {
    setUser(null);
    localStorage.removeItem("lifeline-demo-user");
  }
  function saveUser(u: DemoUser) {
    setUser(u);
    localStorage.setItem("lifeline-demo-user", JSON.stringify(u));
  }
  function saveRequests(r: DonationRequest[]) {
    setRequests(r);
    localStorage.setItem("lifeline-demo-requests", JSON.stringify(r));
  }
  return { ready, user, requests, enter, leave, saveUser, saveRequests };
}
