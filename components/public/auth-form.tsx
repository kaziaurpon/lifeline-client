"use client";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BloodSelect, LocationSelect, Toast } from "../ui";
export function AuthForm({
  register,
  onDemo,
}: {
  register: boolean;
  onDemo: () => void;
}) {
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");
  const [group, setGroup] = useState("");
  const [message, setMessage] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(
      "Account service is not connected in this build. Use the demo workspace to explore.",
    );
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
            <label className="full">
              Avatar
              <input type="file" accept="image/*" name="avatar" />
            </label>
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
        <button className="btn primary full">
          {register ? "Create account" : "Login"} <ArrowRight size={17} />
        </button>
      </form>
      <p>
        {register ? "Already a member? " : "New to Lifeline? "}
        <Link href={register ? "/login" : "/register"}>
          {register ? "Login" : "Register"}
        </Link>
      </p>
      <div className="notice">
        Account integration is currently unavailable.{" "}
        <button className="inline-button" onClick={onDemo}>
          Explore the demo workspace
        </button>
      </div>
      <Toast message={message} />
    </div>
  );
}
