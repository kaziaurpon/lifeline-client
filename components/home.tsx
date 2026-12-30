import Link from "next/link";
import {
  ArrowRight,
  HeartPulse,
  Search,
  Phone,
} from "lucide-react";
import { Button } from "./ui/button";
import { HeroArt } from "./hero-art";
import { StepCards } from "./step-cards";
import { ContactForm } from "./public/contact-form";
export function Home() {
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE || "+8801906118361";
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
          <StepCards />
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
            <a href={"tel:" + contactPhone}>{contactPhone}</a>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
