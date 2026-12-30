import Link from "next/link";
import { ArrowRight, Heart, UserRound, Plus } from "lucide-react";
import type { ComponentProps } from "react";
import { RequestList } from "./requests";

type User = ComponentProps<typeof RequestList>["user"];

export function DonorOverview({ user }: { user: User }) {
  const actions = [
    { href: "/donation-requests", title: "Browse requests", description: "Find someone who needs blood", Icon: Heart },
    { href: "/dashboard/profile", title: "Update profile", description: "Keep your details up to date", Icon: UserRound },
  ];
  return <div className="donor-overview">
    <div className="donor-welcome">
      <div>
        <div className="dashboard-kicker">Your dashboard</div>
        <h1>Welcome, {user.name.split(" ")[0]}</h1>
        <p>Here’s what’s happening in your blood donation community.</p>
      </div>
      <Link className="btn primary" href="/dashboard/create-donation-request"><Plus size={18} /> New request</Link>
    </div>
    <div className="donor-panels">
      <section className="donor-activity" aria-label="Recent donation requests">
        <RequestList user={user} scope="recent" />
      </section>
      <aside className="donor-actions">
        <div className="dashboard-kicker">Quick actions</div>
        <h2>Make a difference</h2>
        {actions.map(({ href, title, description, Icon }) => <Link href={href} key={href}>
          <span className="donor-action-icon"><Icon size={19} /></span>
          <span><strong>{title}</strong><small>{description}</small></span>
          <ArrowRight size={16} />
        </Link>)}
      </aside>
    </div>
  </div>;
}
