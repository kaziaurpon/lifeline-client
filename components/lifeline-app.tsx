"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
  MapPin,
  CalendarDays,
  Clock,
  Wallet,
} from "lucide-react";
import { Brand } from "./brand";
import { Home } from "./home";
import { AuthForm } from "./public/auth-form";
import { Chat } from "./public/chat";
import { RequestCards } from "./public/request-board";
import { DonorSearch } from "./public/donor-search";
import { Eligibility } from "./public/eligibility";
import { Dashboard, Dialog } from "./dashboard";
import { Empty, formatDate, formatTime, Toast } from "./ui";
import { useDemo } from "@/lib/demo";
import type { DemoUser, DonationRequest } from "@/lib/types";
function Header({ user, leave }: { user: DemoUser | null; leave: () => void }) {
  const [menu, setMenu] = useState(false);
  const router = useRouter();
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand />
        <nav
          className={menu ? "main-nav expanded" : "main-nav"}
          aria-label="Main navigation"
        >
          <Link href="/donation-requests" onClick={() => setMenu(false)}>
            Donation Requests
          </Link>
          {user ? (
            <>
              <Link href="/funding" onClick={() => setMenu(false)}>
                Funding
              </Link>
              <details className="account-menu">
                <summary>
                  <span className="avatar">{user.name[0]}</span>
                  <ChevronDown size={16} />
                </summary>
                <div className="menu-list">
                  <Link href="/dashboard" onClick={() => setMenu(false)}>
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      leave();
                      setMenu(false);
                      router.push("/");
                    }}
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              </details>
            </>
          ) : (
            <Link
              className="nav-login"
              href="/login"
              onClick={() => setMenu(false)}
            >
              Login <ArrowRight size={16} />
            </Link>
          )}
        </nav>
        <button
          className="mobile-toggle icon-button"
          aria-label="Toggle navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>Connecting donors and communities across Bangladesh.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/donation-requests">Donation requests</Link>
            <Link href="/search">Search donors</Link>
          </div>
          <div>
            <h3>Resources</h3>
            <Link href="/eligibility">Donor guidance</Link>
            <Link href="/#contact">Contact us</Link>
          </div>
          <div>
            <h3>Social</h3>
            <span className="social-x" aria-label="X logo">
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l7.3-8.4L1 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L6.5 3.9H4.7L17.8 20Z" />
              </svg>
            </span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Lifeline. Blood Donation Network.</span>
          <span>Made for community care</span>
        </div>
      </div>
    </footer>
  );
}
function Details({
  requestId,
  request,
  user,
  save,
}: {
  requestId: string;
  request?: DonationRequest;
  user: DemoUser | null;
  save: (r: DonationRequest) => void;
}) {
  const [modal, setModal] = useState(false);
  const [message, setMessage] = useState("");
  if (!user)
    return (
      <main className="wrap page narrow">
        <div className="surface">
          <h1>Login to view request</h1>
          <p>Request details are available in the signed-in workspace.</p>
          <Link
            className="btn primary"
            href={
              "/login?returnTo=" + encodeURIComponent("/requests/" + requestId)
            }
          >
            Go to Login <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  if (!request)
    return (
      <main className="wrap page">
        <Empty title="Request not available">
          This request is not in the demo workspace.
        </Empty>
      </main>
    );
  const r = request;
  return (
    <main className="wrap page narrow">
      <div className="notice">Demo request details</div>
      <span className="blood-badge">{r.bloodGroup}</span>
      <h1>{r.recipientName}</h1>
      <div className="surface prose">
        <div className="meta">
          <MapPin size={17} />
          {r.hospital}, {r.address}
        </div>
        <div className="meta">
          <CalendarDays size={17} />
          {formatDate(r.date)}
        </div>
        <div className="meta">
          <Clock size={17} />
          {formatTime(r.time)}
        </div>
        <h2>Request message</h2>
        <p>{r.message}</p>
        <p>
          Requested by {r.requesterName} · {r.requesterEmail}
        </p>
        {r.status === "pending" && (
          <button className="btn primary" onClick={() => setModal(true)}>
            Donate <ArrowRight size={16} />
          </button>
        )}
      </div>
      {modal && (
        <Dialog title="Confirm donation" close={() => setModal(false)}>
          <p>Confirm your interest in this demo request.</p>
          <div className="form-grid">
            <label className="full">
              Donor name
              <input readOnly value={user.name} />
            </label>
            <label className="full">
              Donor email
              <input readOnly value={user.email} />
            </label>
            <button
              className="btn primary full"
              onClick={() => {
                save({
                  ...r,
                  status: "inprogress",
                  donorName: user.name,
                  donorEmail: user.email,
                });
                setModal(false);
                setMessage("Demo donation confirmed.");
              }}
            >
              Confirm
            </button>
          </div>
        </Dialog>
      )}
      <Toast message={message} />
    </main>
  );
}
function Funding() {
  const [notice, setNotice] = useState("");
  return (
    <main className="wrap page">
      <div className="section-heading">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" /> COMMUNITY SUPPORT
          </div>
          <h1>Funding</h1>
        </div>
        <button
          className="btn primary"
          onClick={() =>
            setNotice("Stripe Checkout is not connected in this build.")
          }
        >
          <Wallet size={17} /> Give Fund
        </button>
      </div>
      <p className="lead">
        Community contributions support the Lifeline network.
      </p>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Contributor</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={3}>No verified contributions are available.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Toast message={notice} />
    </main>
  );
}
export function LifelineApp({ path }: { path: string }) {
  const demo = useDemo();
  const router = useRouter();
  function onDemo() {
    demo.enter();
    const dest = new URLSearchParams(window.location.search).get("returnTo");
    router.push(
      dest && /^\/requests\/[A-Za-z0-9-]+$/.test(dest) ? dest : "/dashboard",
    );
  }
  if (path.startsWith("/dashboard")) {
    if (!demo.ready)
      return <div className="loading-page">Loading workspace…</div>;
    if (demo.user)
      return (
        <Dashboard
          path={path}
          user={demo.user}
          requests={demo.requests}
          saveUser={demo.saveUser}
          saveRequests={demo.saveRequests}
          leave={demo.leave}
        />
      );
    return (
      <>
        <Header user={null} leave={demo.leave} />
        <main className="wrap page narrow">
          <h1>Workspace login</h1>
          <p>Open the demo workspace to explore dashboard pages.</p>
          <button className="btn primary" onClick={onDemo}>
            Open demo workspace <ArrowRight size={16} />
          </button>
        </main>
      </>
    );
  }
  let content: React.ReactNode;
  if (path === "/") content = <Home />;
  else if (path === "/donation-requests")
    content = <RequestCards demoRequests={demo.requests} />;
  else if (path === "/search") content = <DonorSearch />;
  else if (path === "/eligibility") content = <Eligibility />;
  else if (path === "/login" || path === "/register")
    content = (
      <main className="wrap">
        <AuthForm register={path === "/register"} onDemo={onDemo} />
      </main>
    );
  else if (path === "/funding")
    content = demo.user ? (
      <Funding />
    ) : (
      <main className="wrap page">
        <h1>Funding</h1>
        <Link className="btn primary" href="/login">
          Login to continue
        </Link>
      </main>
    );
  else if (path.startsWith("/requests/")) {
    const r = demo.requests.find((x) => x.id === path.split("/")[2]);
    content = (
      <Details
        requestId={path.split("/")[2]}
        request={r}
        user={demo.user}
        save={(updated) =>
          demo.saveRequests(
            demo.requests.map((x) => (x.id === updated.id ? updated : x)),
          )
        }
      />
    );
  } else
    content = (
      <main className="wrap page narrow">
        <div className="eyebrow">404 · PAGE NOT FOUND</div>
        <h1>Page not found.</h1>
        <p>The page you are looking for is unavailable.</p>
        <Link className="btn primary" href="/">
          Back to home <ArrowRight size={16} />
        </Link>
      </main>
    );
  return (
    <>
      <Header user={demo.user} leave={demo.leave} />
      {content}
      <Footer />
      <Chat />
    </>
  );
}
