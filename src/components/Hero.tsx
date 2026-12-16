import { site } from "../data/site";
import { FacebookIcon, InstagramIcon, PhoneIcon, SmsIcon } from "./Icons";
import { BunDoodle, CakeDoodle, StarDoodle, TreeDoodle } from "./Doodles";
import Heart from "./Heart";

export default function Hero() {
  return (
    <header className="hero">
      {site.christmas ? (
        <>
          <TreeDoodle className="doodle d-cake" size={78} />
          <StarDoodle className="doodle d-bun" size={74} />
        </>
      ) : (
        <>
          <CakeDoodle className="doodle d-cake" size={78} />
          <BunDoodle className="doodle d-bun" size={78} />
        </>
      )}

      <h1 className="hand-title">{site.name}</h1>
      <div className="logo-wrap">
        <img className="hero-logo" src="/logo.webp" alt="Tanja – Hembakat bageri" width={190} height={190} />
      </div>
      <p className="hero-tagline">{site.tagline}</p>
      <p className="hero-intro">
        {site.intro} <Heart />
      </p>

      <nav className="links" aria-label="Kontakt och sociala medier">
        {site.christmas && (
          <a className="link-btn xmas-btn" href="#jul">
            <img src="/christmas/star.webp" alt="" width={30} height={34} /> Julkakor – 30 st för 350 kr
          </a>
        )}
        <a className="link-btn primary" href="#meny">
          Se menyn &amp; beställ
        </a>
        <div className="links-row">
          <a className="link-btn" href={`tel:${site.phoneE164}`}>
            <PhoneIcon /> Ring
          </a>
          <a className="link-btn" href={`sms:${site.phoneE164}`}>
            <SmsIcon /> SMS
          </a>
        </div>
        {site.socials.instagram && (
          <a className="link-btn instagram-solid" href={site.socials.instagram} target="_blank" rel="noreferrer">
            <InstagramIcon /> Instagram – {site.socials.instagramLabel}
          </a>
        )}
        {site.socials.facebook && (
          <a className="link-btn facebook-solid" href={site.socials.facebook} target="_blank" rel="noreferrer">
            <FacebookIcon /> Facebook – {site.socials.facebookLabel}
          </a>
        )}
      </nav>
    </header>
  );
}
