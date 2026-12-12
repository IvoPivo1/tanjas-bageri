import { site } from "../data/site";
import { FacebookIcon, InstagramIcon, PhoneIcon, SmsIcon } from "./Icons";

export default function Hero() {
  return (
    <header className="hero">
      <img className="hero-logo" src="/logo.webp" alt="Tanja – Hembakat bageri" width={180} height={180} />
      <h1>{site.name}</h1>
      <p className="hero-tagline">{site.tagline}</p>
      <p className="hero-intro">{site.intro}</p>

      <nav className="links" aria-label="Kontakt och sociala medier">
        <a className="link-btn primary" href="#meny">
          Se menyn &amp; beställ
        </a>
        <a className="link-btn" href={`tel:${site.phoneE164}`}>
          <PhoneIcon /> Ring {site.phoneDisplay}
        </a>
        <a className="link-btn" href={`sms:${site.phoneE164}`}>
          <SmsIcon /> Skicka SMS
        </a>
        {site.socials.facebook && (
          <a className="link-btn facebook" href={site.socials.facebook} target="_blank" rel="noreferrer">
            <FacebookIcon /> Facebook – {site.socials.facebookLabel}
          </a>
        )}
        {site.socials.instagram && (
          <a className="link-btn instagram" href={site.socials.instagram} target="_blank" rel="noreferrer">
            <InstagramIcon /> Instagram – {site.socials.instagramLabel}
          </a>
        )}
      </nav>
    </header>
  );
}
