import { site } from "../data/site";
import { BunDoodle, CakeDoodle } from "./Doodles";
import Heart from "./Heart";

export default function Footer() {
  return (
    <footer className="footer">
      <BunDoodle className="doodle d-foot-left" size={70} />
      <CakeDoodle className="doodle d-foot-right" size={70} />

      <p className="kontakt">Kontakt:</p>
      <p className="footer-contact">
        tel: <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a>
        <br />
        <b>Dm(Fb):</b>{" "}
        <a href={site.socials.facebook} target="_blank" rel="noreferrer">
          {site.socials.facebookLabel}
        </a>
        <br />
        <b>Instagram:</b>{" "}
        <a href={site.socials.instagram} target="_blank" rel="noreferrer">
          {site.socials.instagramLabel}
        </a>
      </p>

      <div className="greetings">
        <p>
          Beställ i god tid inför alla dina firanden och speciella tillfällen! <Heart />
        </p>
        <p>
          Нарачајте навреме, за секоја ваша свеченост и забава! <Heart />
        </p>
        <p>
          Rezervišite na vreme za sve vaše zabave i posebne trenutke! <Heart />
        </p>
      </div>

      <img className="footer-logo" src="/logo.webp" alt="" width={72} height={72} />
      <p className="footer-small">{site.name} · Est. 2025</p>
    </footer>
  );
}
