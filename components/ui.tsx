"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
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
type ToastTone = "success" | "error" | "info";
const subscribeToMount = () => () => {};
export function Toast({ message, tone }: { message: string; tone?: ToastTone }) {
  return message ? <ToastMessage key={message} message={message} tone={tone} /> : null;
}
function ToastMessage({ message, tone }: { message: string; tone?: ToastTone }) {
  const [show, setShow] = useState(true);
  const mounted = useSyncExternalStore(subscribeToMount, () => true, () => false);
  const kind = tone ?? (/could not|failed|error|unavailable|invalid|unable|try again/i.test(message)
    ? "error" : /saved|updated|deleted|confirmed|received|recorded|success/i.test(message)
      ? "success" : "info");
  const Icon = kind === "error" ? AlertCircle : kind === "success" ? CheckCircle2 : Info;
  useEffect(() => {
    const id = setTimeout(() => setShow(false), kind === "error" ? 8000 : 5000);
    return () => clearTimeout(id);
  }, [kind]);
  return mounted && show ? createPortal(
    <div role={kind === "error" ? "alert" : "status"} className={`toast toast-${kind}`}>
      <Icon size={24} aria-hidden="true" className="toast-icon" />
      <div><strong>{kind === "error" ? "Something went wrong" : kind === "success" ? "Success" : "Notice"}</strong><span>{message}</span></div>
      <button type="button" className="toast-close" onClick={() => setShow(false)} aria-label="Dismiss notification"><X size={18} /></button>
    </div>, document.body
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
