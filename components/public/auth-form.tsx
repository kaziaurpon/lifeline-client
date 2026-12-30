"use client";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { uploadAvatar } from "@/lib/upload-avatar";
import { BloodSelect, LocationSelect, Toast } from "../ui";
import { AvatarPicker } from "../avatar-picker";
export function AuthForm({
  register,
}: {
  register: boolean;
}) {
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [group, setGroup] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  useEffect(() => {
    if (!isPending && session && !busy) router.replace("/dashboard");
  }, [isPending, session, busy, router]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    if (register && password !== form.get("confirm")) return setMessage("Invalid: passwords do not match.");
    setBusy(true);
    setMessage("");
    try {
      const avatar = form.get("avatar");
      const { error } = register
        ? await authClient.signUp.email({
            email, password, name: String(form.get("name")),
            bloodGroup: group, district, upazila,
            image: avatar instanceof File && avatar.size ? await uploadAvatar(avatar) : undefined,
          })
        : await authClient.signIn.email({ email, password });
      if (error) throw new Error(error.message);
      const requestId = !register ? new URLSearchParams(window.location.search).get("request") : null;
      router.replace(requestId ? "/requests/" + encodeURIComponent(requestId) : "/dashboard");
    } catch (err) {
      setMessage("Could not continue: " + (err as Error).message);
      setBusy(false);
    }
  }
  return (
    <div className="form-page">
      <div className="eyebrow">
        <span className="eyebrow-line" /> LIFELINE COMMUNITY
      </div>
      <h1>{register ? "Join as a donor" : "Welcome back."}</h1>
      <p>
        {register
          ? "Create a profile to join the donor network."
          : "Log in to access your Lifeline workspace."}
      </p>
      <form className="form-grid" onSubmit={submit}>
        {register && (
          <>
            <label className="full">
              Full name
              <input required name="name" placeholder="Your full name" />
            </label>
            <div className="full"><AvatarPicker /></div>
            <label className="full">
              Blood group
              <BloodSelect value={group} onChange={setGroup} />
            </label>
            <LocationSelect
              district={district}
              upazila={upazila}
              setDistrict={setDistrict}
              setUpazila={setUpazila}
            />
          </>
        )}
        <label className="full">
          Email
          <input
            type="email"
            required
            name="email"
            placeholder="you@example.com"
          />
        </label>
        <label className="full">
          Password
          <input
            type="password"
            required
            minLength={8}
            name="password"
            autoComplete={register ? "new-password" : "current-password"}
          />
        </label>
        {register && (
          <label className="full">
            Confirm password
            <input
              type="password"
              required
              name="confirm"
              autoComplete="new-password"
            />
          </label>
        )}
        <button className="btn primary full" disabled={busy}>
          {register ? "Create account" : "Login"} <ArrowRight size={17} />
        </button>
      </form>
      <p>
        {register ? "Already a member? " : "New to Lifeline? "}
        <Link href={register ? "/login" : "/register"}>
          {register ? "Login" : "Register"}
        </Link>
      </p>
      <Toast message={message} />
    </div>
  );
}
