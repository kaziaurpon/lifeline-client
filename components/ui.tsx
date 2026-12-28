"use client";
import { useEffect, useState } from "react";
import geo from "@/data/bangladesh.json";
import { groups } from "@/lib/types";
export function BloodSelect({
  value,
  onChange,
  required = true,
}: {
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <select
      value={value}
      required={required}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Select blood group</option>
      {groups.map((g) => (
        <option key={g}>{g}</option>
      ))}
    </select>
  );
}
export function LocationSelect({
  district,
  upazila,
  setDistrict,
  setUpazila,
}: {
  district: string;
  upazila: string;
  setDistrict: (v: string) => void;
  setUpazila: (v: string) => void;
}) {
  const selected = geo.districts.find((d) => d.name === district);
  const areas = geo.upazilas
    .filter((u) => u.district_id === selected?.id)
    .sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <label>
        District
        <select
          required
          value={district}
          onChange={(e) => {
            setDistrict(e.target.value);
            setUpazila("");
          }}
        >
          <option value="">Select district</option>
          {[...geo.districts]
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((d) => (
              <option key={d.id}>{d.name}</option>
            ))}
        </select>
      </label>
      <label>
        Upazila
        <select
          required
          disabled={!district}
          value={upazila}
          onChange={(e) => setUpazila(e.target.value)}
        >
          <option value="">Select upazila</option>
          {areas.map((u) => (
            <option key={u.id}>{u.name}</option>
          ))}
        </select>
      </label>
    </>
  );
}
export function Toast({ message }: { message: string }) {
  return message ? <ToastMessage key={message} message={message} /> : null;
}
function ToastMessage({ message }: { message: string }) {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const id = setTimeout(() => setShow(false), 4000);
    return () => clearTimeout(id);
  }, []);
  return show ? (
    <div role="status" className="toast">
      {message}
    </div>
  ) : null;
}
export function formatDate(date: string) {
  return new Date(date + "T12:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  return (
    (h % 12 || 12) +
    ":" +
    String(m).padStart(2, "0") +
    (h >= 12 ? " PM" : " AM")
  );
}
export function Empty({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
