import { site } from "../data/site";
import { cookies } from "../data/christmas";

// A slowly scrolling band with the names of some of the treats.
const names = [
  "Kiflice",
  "Baklava",
  "Pogača",
  "Vanilice",
  "Ekleri",
  "Čupavci",
  "Urnebes",
  "Rafaelo kocke",
  "Orah štangle",
  "Ruska salata",
  "Slane rolate",
  "Sitni kolači",
];

// At Christmas: the cookie photos, with a greeting between them in each language.
const greetings = ["God jul", "Božikni kolačinja", "Среќен Божиќ", "Srećan Božić", "30 st · 350 kr"];

function CookieBand() {
  const row = (copy: string) =>
    cookies.map((c, i) => (
      <span key={copy + c.src} className="marquee-cookie">
        <img src={c.src} alt="" loading="eager" decoding="async" />
        {i % 2 === 1 && <span>{greetings[((i - 1) / 2) % greetings.length]}</span>}
      </span>
    ));
  return (
    <a href="#jul" className="marquee marquee-xmas" aria-label="Se julkakorna">
      <div className="marquee-track">
        {row("a")}
        {row("b")}
      </div>
    </a>
  );
}

export default function Marquee() {
  if (site.christmas) return <CookieBand />;

  const row = (copy: string) =>
    names.map((n) => (
      <span key={copy + n}>
        {n} <i>❤</i>
      </span>
    ));
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
