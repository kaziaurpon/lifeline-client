"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  UserRound,
  ClipboardList,
  Plus,
  Users,
  ChartNoAxesCombined,
  Menu,
  ArrowRight,
  LogOut,
  Heart,
  Wallet,
  FileText,
} from "lucide-react";
import { Brand } from "./brand";
import { Empty, Toast } from "./ui";
import { RequestTable } from "./dashboard/request-table";
import { Profile } from "./dashboard/profile";
import { RequestForm } from "./dashboard/request-form";
import { Charts } from "./dashboard/charts";
import { UsersPanel } from "./dashboard/users-panel";
import type { DemoUser, DonationRequest, Status, DemoRole, DemoFund } from "@/lib/types";
type Props = {
  path: string;
  user: DemoUser;
  requests: DonationRequest[];
  people: DemoUser[];
  funds: DemoFund[];
  savePeople: (people: DemoUser[]) => void;
  saveUser: (u: DemoUser) => void;
  saveRequests: (r: DonationRequest[]) => void;
  leave: () => void;
};
const statuses: Status[] = ["pending", "inprogress", "done", "canceled"];
export { Dialog } from "./dashboard/dialog";
export function Dashboard({
  path,
  user,
  requests,
  people,
  funds,
  savePeople,
  saveUser,
  saveRequests,
  leave,
}: Props) {
  const [drawer, setDrawer] = useState(false);
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(0);
  const [toast, setToast] = useState("");
  const router = useRouter();
  const own = requests.filter((r) => r.requesterEmail === user.email);
  const status = (id: string, s: Status) => {
    saveRequests(requests.map((r) => (r.id === id ? { ...r, status: s } : r)));
    setToast("Demo request updated.");
  };
  const remove = (id: string) => {
    saveRequests(requests.filter((r) => r.id !== id));
    setToast("Demo request deleted.");
  };
  const links = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/profile", label: "Profile", icon: UserRound },
    {
      href: "/dashboard/my-donation-requests",
      label: "My requests",
      icon: ClipboardList,
    },
    {
      href: "/dashboard/create-donation-request",
      label: "Create request",
      icon: Plus,
    },
  ];
  if (user.role !== "donor")
    links.push({
      href: "/dashboard/all-blood-donation-request",
      label: "All requests",
      icon: FileText,
    });
  if (user.role === "admin")
    links.push({
      href: "/dashboard/all-users",
      label: "All users",
      icon: Users,
    });
  const all = path === "/dashboard/all-blood-donation-request";
  const rows = (all ? requests : own).filter(
    (r) => !filter || r.status === filter,
  );
  let content: React.ReactNode;
  if (path === "/dashboard/profile")
    content = <Profile user={user} saveUser={saveUser} notify={setToast} />;
  else if (
    path === "/dashboard/create-donation-request" ||
    path.startsWith("/dashboard/edit/")
  ) {
    const existing = path.startsWith("/dashboard/edit/")
      ? requests.find((r) => r.id === path.split("/").pop())
      : undefined;
    content =
      user.status === "blocked" && !existing ? (
        <Empty title="Account blocked">
          This demo account cannot create requests.
        </Empty>
      ) : (
        <RequestForm
          key={path}
          user={user}
          existing={existing}
          save={(r) => {
            saveRequests(
              existing
                ? requests.map((x) => (x.id === r.id ? r : x))
                : [r, ...requests],
            );
            router.push("/dashboard/my-donation-requests");
            setToast("Demo request saved.");
          }}
        />
      );
  } else if (path === "/dashboard/all-users") content = <UsersPanel people={people} savePeople={savePeople} />;
  else if (path === "/dashboard/my-donation-requests" || all)
    content = (
      <>
        <div className="eyebrow">REQUEST MANAGEMENT</div>
        <h1>{all ? "All requests" : "My donation requests"}</h1>
        <label className="filter">
          Status
          <select
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value);
              setPage(0);
            }}
          >
            <option value="">All statuses</option>
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        {rows.length ? (
          <RequestTable
            rows={rows.slice(page * 5, page * 5 + 5)}
            onStatus={status}
            onDelete={remove}
            manage={!all || user.role === "admin"}
          />
        ) : (
          <Empty title="No requests">There are no requests to show.</Empty>
        )}
        <div className="pagination">
          <button disabled={!page} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          <span>Page {page + 1}</span>
          <button
            disabled={(page + 1) * 5 >= rows.length}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </>
    );
  else if (path === "/dashboard")
    content = (
      <>
        <div className="eyebrow">
          <span className="eyebrow-line" /> DASHBOARD
        </div>
        <h1>Welcome, {user.name.split(" ")[0]}.</h1>
        <p className="lead">Your Lifeline community workspace.</p>
        {user.role === "donor" ? (
          <>
            {own.length > 0 && (
              <>
                <h2>Recent requests</h2>
                <RequestTable
                  rows={own.slice(0, 3)}
                  onStatus={status}
                  onDelete={remove}
                />
              </>
            )}
            <div className="hero-actions">
              <Link
                className="btn primary"
                href="/dashboard/my-donation-requests"
              >
                View my all request <ArrowRight size={17} />
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="stats-grid">
              {[
                { icon: Heart, label: "Total donors", value: people.filter(p => p.role === "donor").length },
                { icon: Wallet, label: "Total funding (BDT)", value: funds.reduce((sum, fund) => sum + fund.amount, 0) },
                {
                  icon: ChartNoAxesCombined,
                  label: "Donation requests",
                  value: requests.length,
                },
              ].map(({ icon: Icon, label, value }) => (
                <div className="surface stat" key={label}>
                  <span className="icon-box">
                    <Icon size={21} />
                  </span>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <Charts rows={requests} />
          </>
        )}
      </>
    );
  else
    content = (
      <Empty title="Page not found">
        Use the sidebar to return to your workspace.
      </Empty>
    );
  return (
    <div className="dashboard">
      <div className="mobile-dash">
        <button
          className="icon-button"
          onClick={() => setDrawer(!drawer)}
          aria-label="Toggle sidebar"
        >
          <Menu size={22} />
        </button>
        <Brand />
      </div>
      {drawer && (
        <div className="drawer-shade" onClick={() => setDrawer(false)} />
      )}
      <aside className={drawer ? "sidebar open" : "sidebar"}>
        <Brand />
        <div className="side-label">WORKSPACE</div>
        <nav>
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              className={path === href ? "active" : ""}
              href={href}
              onClick={() => setDrawer(false)}
            >
              <Icon size={19} />
              {label}
            </Link>
          ))}
        </nav>
        <div className="side-profile">
          <div className="avatar">{user.name.charAt(0)}</div>
          <div>
            <strong>{user.name}</strong>
            <small>
              {user.role} · {user.status}
            </small>
          </div>
        </div>
        <label className="demo-select">
          Demo role
          <select
            value={user.role}
            onChange={(e) => {
              saveUser({ ...user, role: e.target.value as DemoRole });
              router.push("/dashboard");
            }}
          >
            <option>donor</option>
            <option>volunteer</option>
            <option>admin</option>
          </select>
        </label>
        <button
          className="side-logout"
          onClick={() => {
            leave();
            router.push("/");
          }}
        >
          <LogOut size={18} /> Exit demo
        </button>
      </aside>
      <main className="dash-main">
        <div className="notice">
          Demo workspace · Changes stay in this browser.{" "}
          <button
            className="inline-button"
            onClick={() =>
              saveUser({
                ...user,
                status: user.status === "active" ? "blocked" : "active",
              })
            }
          >
            Toggle demo status
          </button>
        </div>
        {content}
      </main>
      <Toast message={toast} />
    </div>
  );
}
