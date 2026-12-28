"use client";
import { useState } from "react";
import { BloodSelect, LocationSelect } from "../ui";
import type { DemoUser } from "@/lib/types";
export function Profile({
  user,
  saveUser,
  notify,
}: {
  user: DemoUser;
  saveUser: (u: DemoUser) => void;
  notify: (s: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(user);
  return (
    <>
      <div className="section-heading">
        <div>
          <div className="eyebrow">YOUR ACCOUNT</div>
          <h1>Profile</h1>
        </div>
        {!editing && (
          <button
            className="btn secondary"
            onClick={() => {
              setDraft(user);
              setEditing(true);
            }}
          >
            Edit profile
          </button>
        )}
      </div>
      <form
        className="surface form-grid"
        onSubmit={(e) => {
          e.preventDefault();
          saveUser(draft);
          setEditing(false);
          notify("Demo profile saved.");
        }}
      >
        <label>
          Name
          <input
            value={draft.name}
            required
            readOnly={!editing}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          />
        </label>
        <label>
          Email
          <input value={draft.email} readOnly />
        </label>
        <label>
          Avatar
          <input
            type="file"
            accept="image/*"
            disabled={!editing}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                const reader = new FileReader();
                reader.onload = () =>
                  setDraft((d) => ({ ...d, avatar: String(reader.result) }));
                reader.readAsDataURL(f);
              }
            }}
          />
        </label>
        <label>
          Blood group
          {editing ? (
            <BloodSelect
              value={draft.bloodGroup}
              onChange={(v) => setDraft({ ...draft, bloodGroup: v })}
            />
          ) : (
            <input readOnly value={draft.bloodGroup} />
          )}
        </label>
        {editing ? (
          <LocationSelect
            district={draft.district}
            upazila={draft.upazila}
            setDistrict={(v) =>
              setDraft({ ...draft, district: v, upazila: "" })
            }
            setUpazila={(v) => setDraft({ ...draft, upazila: v })}
          />
        ) : (
          <>
            <label>
              District
              <input readOnly value={draft.district} />
            </label>
            <label>
              Upazila
              <input readOnly value={draft.upazila} />
            </label>
          </>
        )}
        {editing && <button className="btn primary full">Save profile</button>}
      </form>
    </>
  );
}
