"use client";
import { useState, type FormEvent } from "react";
import { BloodSelect, LocationSelect } from "../ui";
import type { DonationRequest } from "@/lib/types";

export type RequestFields = Pick<DonationRequest,
  "recipientName" | "district" | "upazila" | "hospital" | "address" | "bloodGroup" | "date" | "time" | "message"
>;

const emptyFields: RequestFields = {
  recipientName: "", district: "", upazila: "", hospital: "", address: "",
  bloodGroup: "", date: "", time: "", message: "",
};

export function RequestForm({ requester, initial, onSubmit, busy = false }: {
  requester?: { name: string; email: string };
  initial?: RequestFields;
  onSubmit: (fields: RequestFields) => void;
  busy?: boolean;
}) {
  const [fields, setFields] = useState<RequestFields>(initial ?? emptyFields);
  function update<K extends keyof RequestFields>(key: K, value: RequestFields[K]) {
    setFields(current => ({ ...current, [key]: value }));
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!busy && requester) onSubmit(fields);
  }
  return <form className="surface form-grid" onSubmit={submit}>
    <label>Requester name<input value={requester?.name ?? ""} placeholder="Unavailable" readOnly /></label>
    <label>Requester email<input value={requester?.email ?? ""} placeholder="Unavailable" readOnly /></label>
    <label className="full">Recipient name<input required value={fields.recipientName} onChange={e => update("recipientName", e.target.value)} /></label>
    <LocationSelect district={fields.district} upazila={fields.upazila}
      setDistrict={v => update("district", v)} setUpazila={v => update("upazila", v)} />
    <label className="full">Hospital name<input required value={fields.hospital} onChange={e => update("hospital", e.target.value)} /></label>
    <label className="full">Full address<input required value={fields.address} onChange={e => update("address", e.target.value)} /></label>
    <label>Blood group<BloodSelect value={fields.bloodGroup} onChange={v => update("bloodGroup", v)} /></label>
    <label>Donation date<input type="date" required value={fields.date} onChange={e => update("date", e.target.value)} /></label>
    <label>Donation time<input type="time" required value={fields.time} onChange={e => update("time", e.target.value)} /></label>
    <label className="full">Request message<textarea required value={fields.message} onChange={e => update("message", e.target.value)} /></label>
    <button className="btn primary full" disabled={busy || !requester}>{busy ? "Saving…" : initial ? "Update Donation Request" : "Request blood"}</button>
  </form>;
}
