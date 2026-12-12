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

export default function Marquee() {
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
