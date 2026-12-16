import { boxPhoto, christmasBox, cookies } from "../data/christmas";
import type { Cart } from "../App";
import Stepper from "./Stepper";
import Reveal from "./Reveal";
import { SnowflakeDoodle } from "./Doodles";

type Props = {
  cart: Cart;
  onChange: (id: string, delta: number) => void;
};

export default function ChristmasSection({ cart, onChange }: Props) {
  const qty = cart[christmasBox.id] ?? 0;

  return (
    <section id="jul" className="section xmas">
      <SnowflakeDoodle className="section-doodle xmas-flake" size={52} />
      <h2 className="section-title">Julkakor</h2>
      <p className="xmas-subtitle">Božikni puter kolačinja</p>

      <Reveal>
        <div className="xmas-card">
          <div className="xmas-photo">
            <img src={boxPhoto} alt="Två julaskar fyllda med hembakade smörkakor" width={1091} height={1100} loading="lazy" />
            <span className="xmas-price">
              {christmasBox.price} kr
              <small>30 st</small>
            </span>
          </div>

          <div className="xmas-body">
            <p className="xmas-name">Miks 30 parčinja</p>
            <p className="xmas-text">
              En ask med 30 hembakade smörkakor i blandade sorter – med sylt, choklad, pistage och florsocker.
              Perfekt till julbordet eller som julklapp.
            </p>

            <div className="xmas-order">
              {qty === 0 ? (
                <button className="link-btn primary xmas-add" onClick={() => onChange(christmasBox.id, 1)}>
                  + Lägg till julkakor
                </button>
              ) : (
                <>
                  <span className="xmas-added">I beställningen</span>
                  <Stepper
                    qty={qty}
                    unit={christmasBox.unit}
                    label="julkakor"
                    onChange={(d) => onChange(christmasBox.id, d)}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </Reveal>

      <p className="xmas-lead">Det här finns i asken</p>
      <ul className="xmas-cookies">
        {cookies.map((c, i) => (
          <li key={c.src} style={{ animationDelay: `${-i * 0.7}s` }}>
            <img src={c.src} alt={c.alt} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </section>
  );
}
