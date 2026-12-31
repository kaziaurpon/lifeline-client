"use client";
import { useState, type FormEvent } from "react";
import { Pencil } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { uploadAvatar } from "@/lib/upload-avatar";
import { AvatarPicker } from "../avatar-picker";
import { BloodSelect, LocationSelect, Toast } from "../ui";

type User = typeof authClient.$Infer.Session.user;

export function ProfileForm({ user }: { user: User }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [group, setGroup] = useState(user.bloodGroup);
  const [district, setDistrict] = useState(user.district);
  const [upazila, setUpazila] = useState(user.upazila);
  const [file, setFile] = useState<File>();
  const [message, setMessage] = useState("");

  async function save(e: FormEvent) {
    e.preventDefault();
    try {
      const image = file ? await uploadAvatar(file) : undefined;
      const { error } = await authClient.updateUser({ name, bloodGroup: group, district, upazila, image });
      if (error) throw new Error(error.message);
      setFile(undefined);
      setEditing(false);
      setMessage("Profile saved.");
    } catch (err) {
      setMessage("Could not save: " + (err as Error).message);
    }
  }

  return (
    <>
      <div className="profile-heading">
        <h1>My profile</h1>
        {!editing && <button className="btn primary profile-edit-button" type="button" onClick={() => setEditing(true)}><Pencil size={16} aria-hidden="true" /> Edit</button>}
      </div>
      <p>Role: {user.role} · Status: {user.status}</p>
      <form className="form-grid" onSubmit={save}>
        <fieldset className="full form-grid" disabled={!editing} style={{ border: 0, padding: 0 }}>
          <div className="full"><AvatarPicker value={user.image ?? undefined} disabled={!editing} onChange={setFile} /></div>
          <label className="full">Full name<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label className="full">Email<input value={user.email} readOnly disabled /></label>
          <label className="full">Blood group<BloodSelect value={group} onChange={setGroup} /></label>
          <LocationSelect district={district} upazila={upazila} setDistrict={setDistrict} setUpazila={setUpazila} />
        </fieldset>
        {editing && <button className="btn primary full">Save</button>}
      </form>
      <Toast message={message} />
    </>
  );
}
