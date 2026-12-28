"use client";
import { useEffect, useState } from "react";
import initial from "@/data/demo-requests.json";
import initialPeople from "@/data/demo-users.json";
import initialFunds from "@/data/demo-funds.json";
import type { DonationRequest, DemoUser, DemoRole, DemoFund } from "./types";

const seed = initial as DonationRequest[];
const peopleSeed = initialPeople as DemoUser[];
const defaultUser = peopleSeed[0];

export function useDemo() {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [requests, setRequests] = useState<DonationRequest[]>(seed);
  const [people, setPeople] = useState<DemoUser[]>(peopleSeed);
  const [funds, setFunds] = useState<DemoFund[]>(initialFunds);

  useEffect(() => {
    try {
      const read = <T,>(key: string, fallback: T): T => {
        const value = localStorage.getItem("lifeline-demo-" + key);
        return value ? JSON.parse(value) as T : fallback;
      };
      // Restore browser-local preview data after hydration.
      /* eslint-disable react-hooks/set-state-in-effect */
      setUser(read<DemoUser | null>("user", null));
      setRequests(read("requests", seed));
      setPeople(read("people", peopleSeed));
      setFunds(read("funds", initialFunds));
      /* eslint-enable react-hooks/set-state-in-effect */
    } catch {
      // Keep the sample data when browser storage is unavailable.
    }
    setReady(true);
  }, []);

  function persist(key: string, value: unknown) {
    try {
      localStorage.setItem("lifeline-demo-" + key, JSON.stringify(value));
    } catch {
      // The preview remains usable in memory if storage is full.
    }
  }
  function enter(role: DemoRole = "donor") {
    const u = { ...(people.find(p => p.email === defaultUser.email) || defaultUser), role };
    setUser(u);
    persist("user", u);
  }
  function leave() {
    setUser(null);
    localStorage.removeItem("lifeline-demo-user");
  }
  function saveUser(u: DemoUser) {
    setUser(u);
    persist("user", u);
    const updated = people.map(p => p.email === u.email ? u : p);
    setPeople(updated);
    persist("people", updated);
  }
  function savePeople(updated: DemoUser[]) {
    setPeople(updated);
    persist("people", updated);
    const current = updated.find(p => p.email === user?.email);
    if (current) {
      setUser(current);
      persist("user", current);
    }
  }
  function saveRequests(updated: DonationRequest[]) {
    setRequests(updated);
    persist("requests", updated);
  }
  function saveFunds(updated: DemoFund[]) {
    setFunds(updated);
    persist("funds", updated);
  }
  return { ready, user, requests, people, funds, enter, leave, saveUser, savePeople, saveRequests, saveFunds };
}
