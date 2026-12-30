"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { uploadAvatar } from "@/lib/upload-avatar";
import { AvatarPicker } from "../avatar-picker";
import { BloodSelect, LocationSelect, Toast } from "../ui";

type User = typeof authClient.$Infer.Session.user;

export function Profile() {
  const router = useRouter();
  const { data, isPending, error } = authClient.useSession();
  // Redirect only after the session check has finished, so reload keeps you here.
  useEffect(() => {
    if (!isPending && !error && !data) router.replace("/login");
  }, [isPending, error, data, router]);
  if (error) return <main className="wrap page narrow"><p>Could not load your account. Please reload.</p></main>;
  if (!data) return <main className="wrap page narrow"><p>Loading…</p></main>;
  return <ProfileForm key={data.user.id} user={data.user} />;
}

function ProfileForm({ user }: { user: User }) {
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
      setEditing(false);
      setMessage("Profile saved.");
    } catch (err) {
      setMessage("Could not save: " + (err as Error).message);
    }
  }

  return (
    <main className="wrap page narrow">
      <h1>Welcome, {user.name}</h1>
      <p>Role: {user.role} · Status: {user.status}</p>
      <p style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <Link className="btn secondary" href="/dashboard/my-donation-requests">My requests</Link>
        <Link className="btn secondary" href="/dashboard/create-donation-request">Create request</Link>
      </p>
      {!editing && <button className="btn secondary" type="button" onClick={() => setEditing(true)}>Edit</button>}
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
    </main>
  );
}
