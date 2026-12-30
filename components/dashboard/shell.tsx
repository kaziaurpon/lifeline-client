"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X, LayoutDashboard, UserRound, Heart, Plus, Wallet, Users, ChevronDown, LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Brand } from "../brand";
import { ProfileForm } from "./profile";
import { RequestForm, RequestList } from "./requests";
import { AllUsers } from "./users";
import { Overview } from "./overview";
import { DonorOverview } from "./donor-overview";
import { Funding } from "../public/funding";

type DashboardUser = typeof authClient.$Infer.Session.user;

function AccountMenu({ user }: { user: DashboardUser }) {
  const [imageFailed, setImageFailed] = useState(false);
  const menuRef = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) menuRef.current?.removeAttribute("open");
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") menuRef.current?.removeAttribute("open");
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);
  const initials = user.name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
  return <details ref={menuRef} className="dashboard-account">
    <summary aria-label="Open account menu">
      <span className="dashboard-avatar">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {user.image && !imageFailed ? <img src={user.image} alt="" onError={() => setImageFailed(true)} /> : initials || <UserRound size={20} />}
      </span>
      <span className="dashboard-account-name"><strong>{user.name}</strong><small>{user.role} account</small></span>
      <ChevronDown size={16} />
    </summary>
    <div className="dashboard-account-menu" onClick={e => {
      const target = e.target as HTMLElement;
      if (target.closest("a")) e.currentTarget.parentElement?.removeAttribute("open");
    }}>
      <Link href="/dashboard/profile"><UserRound size={16} /> My profile</Link>
      <button onClick={async () => { await authClient.signOut(); window.location.assign("/"); }}><LogOut size={16} /> Logout</button>
    </div>
  </details>;
}

export function Dashboard({ path }: { path: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data, isPending, error } = authClient.useSession();
  // Wait for the session check, so a reload never bounces to login.
  useEffect(() => {
    if (!isPending && !error && !data) router.replace("/login");
  }, [isPending, error, data, router]);
  if (!data) return <main className="wrap page"><p>{error ? "Please reload." : "Loading…"}</p></main>;
  const user = data.user;
  const admin = user.role === "admin";
  const staff = admin || user.role === "volunteer";
  const links = [
    ["/dashboard", "Home"], ["/dashboard/profile", "Profile"],
    ["/dashboard/my-donation-requests", "My requests"], ["/dashboard/create-donation-request", "Create request"],
    ["/dashboard/funding", "Funding"],
    ...(staff ? [["/dashboard/all-blood-donation-request", "All requests"]] : []),
    ...(admin ? [["/dashboard/all-users", "All users"]] : []),
  ];
  const denied = <p>You do not have access to this page.</p>;
  let content: React.ReactNode = <p>Page not found.</p>;
  if (path === "/dashboard") content = (
    <>
      {staff ? <Overview user={user} /> : <DonorOverview user={user} />}
    </>
  );
  else if (path === "/dashboard/profile") content = <ProfileForm key={user.id} user={user} />;
  else if (path === "/dashboard/funding") content = <Funding dashboard />;
  else if (path === "/dashboard/create-donation-request") content = <RequestForm user={user} />;
  else if (path.startsWith("/dashboard/edit/")) content = <RequestForm user={user} id={path.split("/")[3]} />;
  else if (path === "/dashboard/my-donation-requests") content = <RequestList key="mine" user={user} scope="mine" />;
  else if (path === "/dashboard/all-blood-donation-request") content = staff ? <RequestList key="all" user={user} scope="all" /> : denied;
  else if (path === "/dashboard/all-users") content = admin ? <AllUsers /> : denied;
  return (
    <div className="dashboard">
      {open && <button className="dashboard-drawer-shade" aria-label="Close sidebar" onClick={() => setOpen(false)} />}
      <aside className={open ? "sidebar open" : "sidebar"}>
        <button className="dashboard-drawer-close" aria-label="Close sidebar" onClick={() => setOpen(false)}><X size={20} /></button>
        <Brand />
        <div className="side-label">Workspace</div>
        <nav onClick={() => setOpen(false)}>
          {links.map(([href, label]) => {
            const Icon = ({ Home: LayoutDashboard, Profile: UserRound, "My requests": Heart, "Create request": Plus, Funding: Wallet, "All requests": Heart, "All users": Users } as const)[label as "Home"];
            return <Link key={href} href={href} className={path === href ? "active" : ""}><Icon size={18} />{label}</Link>;
          })}
          <Link href="/">Back to website</Link>
        </nav>
        <AccountMenu key={user.id} user={user} />
      </aside>
      <main className="dash-main">
        <header className="dashboard-topbar">
          <div className="dashboard-breadcrumb">
            <button className="mobile-dash icon-button" aria-label="Toggle menu" onClick={() => setOpen(!open)}><Menu size={22} /></button>
            <span>Workspace</span><span aria-hidden="true">/</span>
            <strong>{path === "/dashboard" ? "Overview" : links.find(([href]) => href === path)?.[1] || "Request"}</strong>
          </div>
        </header>
        <div className="dashboard-content">{content}</div>
      </main>
    </div>
  );
}
