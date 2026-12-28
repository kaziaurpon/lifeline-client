import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  HeartPulse,
  Search,
  ClipboardList,
  HandHeart,
  Phone,
} from "lucide-react";
import { Button } from "./ui/button";
import { HeroArt } from "./hero-art";
import { ContactForm } from "./public/contact-form";
export function Home() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> BANGLADESH DONOR NETWORK
          </div>
          <h1>
            Give blood.
            <br />
            Give a <em>tomorrow.</em>
          </h1>
          <p>
            Connect with blood donors across Bangladesh. Share a request, find a
            match, and help someone take their next breath.
          </p>
          <div className="hero-actions">
            <Button asChild>
              <Link href="/register">
                Join as a donor <ArrowRight size={18} />
              </Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/search">
                <Search size={18} /> Search Donors
              </Link>
            </Button>
          </div>
          <div className="hero-note">
            <HeartPulse size={17} /> A community built around care
          </div>
        </div>
        <HeroArt />
      </section>
      <section id="how-it-works" className="steps-section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-line" /> HOW IT WORKS
              </div>
              <h2>Care starts with a connection.</h2>
            </div>
            <p>Three simple ways to take part in the Lifeline community.</p>
          </div>
          <div className="steps-grid">
            {[
              {
                icon: HandHeart,
                n: "01",
                title: "Become a donor",
                text: "Create your donor profile and share your blood group and location.",
                href: "/register",
                link: "Join the network",
              },
              {
                icon: Search,
                n: "02",
                title: "Find a donor",
                text: "Search by blood group and location to find a potential match.",
                href: "/search",
                link: "Search donors",
              },
              {
                icon: ClipboardList,
                n: "03",
                title: "Share a request",
                text: "Explore current requests or create one when someone needs blood.",
                href: "/donation-requests",
                link: "View requests",
              },
            ].map(({ icon: Icon, ...s }) => (
              <Link className="step-card" href={s.href} key={s.n}>
                <div className="card-top">
                  <span className="icon-box">
                    <Icon size={23} strokeWidth={1.7} />
                  </span>
                  <span className="card-number">{s.n} / 03</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="text-link">
                  {s.link} <ArrowUpRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap info-section">
        <div className="info-panel">
          <div className="eyebrow">
            <span className="eyebrow-line" /> DONOR GUIDANCE
          </div>
          <h2>Prepare with care.</h2>
          <p>
            Before donating, get enough rest, eat a healthy meal and stay
            hydrated. A healthcare professional can assess your personal
            eligibility.
          </p>
          <Link className="text-link" href="/eligibility">
            Read donor guidance <ArrowRight size={17} />
          </Link>
        </div>
        <div className="contact-panel" id="contact">
          <div className="eyebrow">
            <span className="eyebrow-line" /> CONTACT US
          </div>
          <h2>Get in touch.</h2>
          <p>Have a question about Lifeline? Send our team a message.</p>
          <div className="contact-details">
            <Phone size={16} />{" "}
            {process.env.NEXT_PUBLIC_CONTACT_PHONE ? (
              <a href={"tel:" + process.env.NEXT_PUBLIC_CONTACT_PHONE}>
                {process.env.NEXT_PUBLIC_CONTACT_PHONE}
              </a>
            ) : (
              "Contact phone has not been configured."
            )}
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
