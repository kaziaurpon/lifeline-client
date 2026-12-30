"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, LayoutDashboard, UserRound, Heart, Plus, Wallet, Users } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Brand } from "../brand";
import { ProfileForm } from "./profile";
import { RequestForm, RequestList } from "./requests";
import { AllUsers } from "./users";
import { Overview } from "./overview";
import { DonorOverview } from "./donor-overview";
import { Funding } from "../public/funding";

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
  else if (path === "/dashboard/funding") content = <Funding />;
  else if (path === "/dashboard/create-donation-request") content = <RequestForm user={user} />;
  else if (path.startsWith("/dashboard/edit/")) content = <RequestForm user={user} id={path.split("/")[3]} />;
  else if (path === "/dashboard/my-donation-requests") content = <RequestList key="mine" user={user} scope="mine" />;
  else if (path === "/dashboard/all-blood-donation-request") content = staff ? <RequestList key="all" user={user} scope="all" /> : denied;
  else if (path === "/dashboard/all-users") content = admin ? <AllUsers /> : denied;
  return (
    <div className="dashboard">
      <aside className={open ? "sidebar open" : "sidebar"}>
        <Brand />
        <div className="side-label">Workspace</div>
        <nav onClick={() => setOpen(false)}>
          {links.map(([href, label]) => {
            const Icon = ({ Home: LayoutDashboard, Profile: UserRound, "My requests": Heart, "Create request": Plus, Funding: Wallet, "All requests": Heart, "All users": Users } as const)[label as "Home"];
            return <Link key={href} href={href} className={path === href ? "active" : ""}><Icon size={18} />{label}</Link>;
          })}
          <Link href="/">Back to website</Link>
          <button className="side-logout" onClick={async () => { await authClient.signOut(); window.location.assign("/"); }}>Logout</button>
        </nav>
      </aside>
      <main className="dash-main">
        <button className="mobile-dash icon-button" aria-label="Toggle menu" onClick={() => setOpen(!open)}><Menu size={22} /></button>
        {content}
      </main>
    </div>
  );
}
