import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <img src="/logo.webp" alt="" width={64} height={64} />
      <p>
        <strong>{site.name}</strong> · Hembakat sedan 2025
      </p>
      <p>
        Tel: <a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a>
      </p>
      <p className="footer-langs">
        Нарачајте навреме, за секоја ваша свеченост и забава! ❤️
        <br />
        Rezervišite na vreme za sve vaše zabave i posebne trenutke! ❤️
      </p>
    </footer>
  );
}
