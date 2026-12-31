import Image from "next/image";
import { Activity, Droplet, HeartPulse } from "lucide-react";
import donationArtwork from "../public/images/blood-donation-hero.avif";

export function HeroArt() {
  return (
    <figure className="hero-art">
      <div className="hero-art-header" aria-hidden="true">
        <span><HeartPulse size={17} /> Lifeline visual series</span>
        <span className="hero-art-indicator" />
      </div>
      <div className="hero-art-image">
        <div className="hero-art-image-fallback" aria-hidden="true">
          <span className="fallback-orbit" />
          <span className="fallback-motif fallback-motif-drop">🩸</span>
          <span className="fallback-motif fallback-motif-heart">❤️</span>
          <span className="fallback-motif fallback-motif-hospital">🏥</span>
          <span className="fallback-plus fallback-plus-one">+</span>
          <span className="fallback-plus fallback-plus-two">+</span>
          <span className="fallback-label">A little care goes a long way</span>
          <span className="fallback-caption">DONOR <i /> HOPE <i /> COMMUNITY</span>
        </div>
        <Image
          src={donationArtwork}
          alt="Illustration of hands holding a blood donation bag beside a heart"
          preload
          sizes="(max-width: 760px) 92vw, 440px"
          className="hero-donation-image"
        />
      </div>
      <figcaption className="art-caption" aria-hidden="true">
        <span className="art-caption-drop">🩸</span>
        <span>THE DONOR NETWORK</span>
        <Activity size={17} />
      </figcaption>
      <span className="hero-art-badge hero-art-badge-drop" aria-hidden="true">
        <Droplet size={19} />
      </span>
      <span className="hero-art-badge hero-art-badge-pulse" aria-hidden="true">
        <Activity size={19} />
      </span>
    </figure>
  );
}
