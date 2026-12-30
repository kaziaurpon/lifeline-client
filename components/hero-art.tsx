import Image from "next/image";
import { HeartPulse } from "lucide-react";

export function HeroArt() {
  return (
    <figure className="hero-art">
      <div className="hero-art-header" aria-hidden="true">
        <span><HeartPulse size={17} /> Lifeline visual series</span>
        <span className="hero-art-indicator" />
      </div>
      <div className="hero-art-image">
        <Image
          src="/images/blood-donation-hero.avif"
          alt="Illustration of hands holding a blood donation bag beside a heart"
          width={722}
          height={740}
          unoptimized
          preload
          className="hero-donation-image"
        />
      </div>
      <figcaption className="art-caption" aria-hidden="true">
        <span>FIG. 01</span>
        <span>THE DONOR NETWORK</span>
        <span>✳</span>
      </figcaption>
    </figure>
  );
}
