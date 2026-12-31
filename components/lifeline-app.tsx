"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, Facebook, HeartPulse, Instagram, LayoutDashboard, LogOut, Menu, Search, UserRound, Wallet, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Dashboard } from "./dashboard/shell";
import { Private, RequestDetails } from "./dashboard/requests";
import { Funding } from "./public/funding";
import { Brand } from "./brand";
import { Home } from "./home";
import { AuthForm } from "./public/auth-form";
import { Chat } from "./public/chat";
import { RequestCards } from "./public/request-board";
import { DonorSearch } from "./public/donor-search";
import { Eligibility } from "./public/eligibility";

function Header({ path, revealOnScroll = false }: { path: string; revealOnScroll?: boolean }) {
  const [menu, setMenu] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const accountRef = useRef<HTMLDetailsElement>(null);
  const { data } = authClient.useSession();
  useEffect(() => {
    if (!revealOnScroll) return;
    let previousY = window.scrollY;
    let previousDirection: "up" | "down" | null = null;
    let directionDistance = 0;
    function handleScroll() {
      const currentY = window.scrollY;
      const delta = currentY - previousY;
      previousY = currentY;
      const distance = Math.abs(delta);
      if (distance < 2) return;
      const direction = delta < 0 ? "up" : "down";
      if (direction !== previousDirection) {
        previousDirection = direction;
        directionDistance = 0;
      }
      directionDistance += distance;
      if (direction === "up" && directionDistance >= 8) setRevealed(true);
      if (direction === "down" && directionDistance >= 8 && currentY > 12) setRevealed(false);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [revealOnScroll]);
  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        accountRef.current.open = false;
      }
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && accountRef.current?.open) {
        accountRef.current.open = false;
        accountRef.current.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);
  return <header className={`site-header${revealOnScroll ? " dashboard-scroll-header" : ""}`} data-revealed={revealOnScroll ? revealed : undefined}><div className={`wrap header-inner${data ? "" : " logged-out-header"}`}>
    <Brand />
    <nav className={menu ? "main-nav expanded" : "main-nav"} aria-label="Main navigation">
      <Link className="nav-pill" href="/donation-requests" aria-current={path === "/donation-requests" ? "page" : undefined} onClick={() => setMenu(false)}><HeartPulse size={16} aria-hidden="true" /> Donation Requests</Link>
      <Link className="nav-pill" href="/search" aria-current={path === "/search" ? "page" : undefined} onClick={() => setMenu(false)}><Search size={16} aria-hidden="true" /> Find a donor</Link>
      {data && <Link className="nav-pill" href="/funding" aria-current={path === "/funding" ? "page" : undefined} onClick={() => setMenu(false)}><Wallet size={16} aria-hidden="true" /> Funding</Link>}
    </nav>
    <div className={`header-tools${data ? "" : " logged-out-tools"}`}>
    {data && <details ref={accountRef} className="header-account">
      <summary aria-label="Account menu">
        <span className="header-avatar">
          {data.user.image
            // eslint-disable-next-line @next/next/no-img-element
            ? <img src={data.user.image} alt="" width={38} height={38} />
            : data.user.name[0]?.toUpperCase() || <UserRound size={20} />}
        </span>
        <span className="header-account-name">{data.user.name}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <div className="header-account-panel">
        <div className="header-account-identity"><strong>{data.user.name}</strong><small>{data.user.email}</small></div>
        <Link href="/dashboard" onClick={() => { if (accountRef.current) accountRef.current.open = false; setMenu(false); }}><LayoutDashboard size={17} /> Dashboard</Link>
        <Link href="/dashboard/profile" onClick={() => { if (accountRef.current) accountRef.current.open = false; setMenu(false); }}><UserRound size={17} /> My profile</Link>
        <button type="button" onClick={async () => { await authClient.signOut(); window.location.assign("/"); }}><LogOut size={17} /> Logout</button>
      </div>
    </details>}
    {!data && <>
      <Link className="nav-login" href="/login" onClick={() => setMenu(false)}>Sign in</Link>
      <Link className="nav-join" href="/register" onClick={() => setMenu(false)}>Join as a donor <ArrowRight size={16} aria-hidden="true" /></Link>
    </>}
    <button className="mobile-toggle icon-button" aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>
      {menu ? <X size={22} /> : <Menu size={22} />}
    </button>
    </div>
  </div></header>;
}
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-intro">
            <Brand />
            <p>Connecting blood donors and communities across Bangladesh.</p>
            <nav className="footer-socials" aria-label="Social platforms">
              <a className="social-link" href="https://x.com/" target="_blank" rel="noreferrer" aria-label="Visit X (opens in a new tab)">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                  <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l7.3-8.4L1 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L6.5 3.9H4.7L17.8 20Z" />
                </svg>
              </a>
              <a className="social-link" href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Visit Facebook (opens in a new tab)">
                <Facebook size={17} aria-hidden="true" />
              </a>
              <a className="social-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Visit Instagram (opens in a new tab)">
                <Instagram size={17} aria-hidden="true" />
              </a>
            </nav>
          </div>
          <nav aria-label="Footer explore" className="footer-links">
            <h3>Explore</h3>
            <Link href="/donation-requests">Donation requests</Link>
            <Link href="/search">Search donors</Link>
            <Link href="/funding">Funding</Link>
          </nav>
          <nav aria-label="Footer resources" className="footer-links">
            <h3>Resources</h3>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
            <Link href="/eligibility">Donor guidance</Link>
            <Link href="/#contact">Contact us</Link>
          </nav>
          <aside className="footer-community">
            <svg className="footer-pulse" viewBox="0 0 180 60" fill="none" aria-hidden="true">
              <path d="M0 33h48l10-14 12 31 17-44 15 33 9-6h69" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Community care</span>
            <p>Find a blood request in your community.</p>
            <Link href="/donation-requests">Browse requests <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </aside>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Lifeline. Blood Donation Network.</span>
          <span className="footer-credit">Made for community care<br />Made by <strong>Kazi Aurpon</strong></span>
        </div>
      </div>
    </footer>
  );
}
export function LifelineApp({ path }: { path: string }) {
  if (path === "/dashboard" || path.startsWith("/dashboard/")) return <><Header key={path} path={path} revealOnScroll /><Dashboard path={path} /><Chat /></>;
  let content: React.ReactNode;
  if (path === "/") content = <Home />;
  else if (path === "/donation-requests") content = <RequestCards />;
  else if (path === "/search") content = <DonorSearch />;
  else if (path === "/eligibility") content = <Eligibility />;
  else if (path === "/login" || path === "/register") content = (
    <main className="wrap"><AuthForm register={path === "/register"} /></main>
  );
  else if (path.startsWith("/requests/")) content = <Private requestId={path.split("/")[2]}>{(user) => <RequestDetails user={user} id={path.split("/")[2]} />}</Private>;
  else if (path === "/funding") content = <Private>{() => <Funding />}</Private>;
  else if (path.startsWith("/requests/")) content = (
    <main className="wrap page narrow">
      <h1>Workspace unavailable</h1>
      <p>This page is not built yet.</p>
      <Link className="btn secondary" href="/">Back to home</Link>
    </main>
  );
  else content = (
    <main className="wrap page narrow">
      <div className="eyebrow">404 · PAGE NOT FOUND</div>
      <h1>Page not found.</h1>
      <Link className="btn primary" href="/">Back to home <ArrowRight size={16} /></Link>
    </main>
  );
  return <><Header path={path} />{content}<Footer /><Chat /></>;
}
