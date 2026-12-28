"use client";
import { useState, type FormEvent } from "react";
import { BloodSelect, LocationSelect } from "../ui";
import type { DemoUser, DonationRequest } from "@/lib/types";
export function RequestForm({
  user,
  existing,
  save,
}: {
  user: DemoUser;
  existing?: DonationRequest;
  save: (r: DonationRequest) => void;
}) {
  const [district, setDistrict] = useState(existing?.district || "");
  const [upazila, setUpazila] = useState(existing?.upazila || "");
  const [group, setGroup] = useState(existing?.bloodGroup || "");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<
      string,
      string
    >;
    save({
      ...existing,
      id: existing?.id || "LL-" + Date.now(),
      recipientName: f.recipientName,
      district,
      upazila,
      bloodGroup: group,
      hospital: f.hospital,
      address: f.address,
      date: f.date,
      time: f.time,
      message: f.message,
      requesterName: existing?.requesterName || user.name,
      requesterEmail: existing?.requesterEmail || user.email,
      status: existing?.status || "pending",
    });
  }
  return (
    <>
      <div className="eyebrow">DONATION REQUEST</div>
      <h1>{existing ? "Edit request" : "Create a request"}</h1>
      <form className="surface form-grid" onSubmit={submit}>
        <label>
          Requester name
          <input readOnly value={user.name} />
        </label>
        <label>
          Requester email
          <input readOnly value={user.email} />
        </label>
        <label className="full">
          Recipient name
          <input
            required
            name="recipientName"
            defaultValue={existing?.recipientName}
          />
        </label>
        <LocationSelect
          district={district}
          upazila={upazila}
          setDistrict={setDistrict}
          setUpazila={setUpazila}
        />
        <label>
          Hospital name
          <input required name="hospital" defaultValue={existing?.hospital} />
        </label>
        <label>
          Blood group
          <BloodSelect value={group} onChange={setGroup} />
        </label>
        <label className="full">
          Full address
          <input required name="address" defaultValue={existing?.address} />
        </label>
        <label>
          Donation date
          <input
            required
            type="date"
            name="date"
            defaultValue={existing?.date}
          />
        </label>
        <label>
          Donation time
          <input
            required
            type="time"
            name="time"
            defaultValue={existing?.time}
          />
        </label>
        <label className="full">
          Request message
          <textarea
            required
            name="message"
            rows={4}
            defaultValue={existing?.message}
          />
        </label>
        <button className="btn primary full">
          {existing ? "Update Donation Request" : "Request blood"}
        </button>
      </form>
    </>
  );
}
