import { useMemo, useState } from "react";
import { menu, posnoMenu } from "./data/menu";
import { gallery } from "./data/gallery";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import MenuSection from "./components/MenuSection";
import InstagramSlider from "./components/InstagramSlider";
import Gallery from "./components/Gallery";
import OrderForm from "./components/OrderForm";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import InAppBanner from "./components/InAppBanner";
import ChristmasSection from "./components/ChristmasSection";
import Snow from "./components/Snow";
import { BunDoodle, CakeDoodle, WheatDoodle } from "./components/Doodles";
import { christmasBox } from "./data/christmas";
import { site } from "./data/site";

export type Cart = Record<string, number>;

const allItems = [
  ...(site.christmas ? [christmasBox] : []),
  ...(site.posno ? posnoMenu.items : []),
  ...menu.flatMap((c) => c.items),
];

const features = [
  { icon: <BunDoodle size={46} />, text: "Hembakat med kärlek" },
  { icon: <WheatDoodle size={46} />, text: "Recept från Balkan" },
  { icon: <CakeDoodle size={46} />, text: "Till fester & högtider" },
];

export default function App() {
  const [cart, setCart] = useState<Cart>({});

  const changeQty = (id: string, delta: number) =>
    setCart((prev) => {
      const next = { ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) };
      if (next[id] === 0) delete next[id];
      return next;
    });

  const lines = useMemo(
    () =>
      allItems
        .filter((item) => cart[item.id])
        .map((item) => ({ item, qty: cart[item.id] })),
    [cart],
  );
  const total = lines.reduce((sum, l) => sum + l.item.price * l.qty, 0);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);

  return (
    <>
      {site.christmas && <Snow />}
      <div className={`paper${site.christmas ? " christmas" : ""}`}>
        <InAppBanner />
        <Hero />
        <Marquee />

        <main>
          <Reveal>
            <ul className="features">
              {features.map((f) => (
                <li key={f.text}>
                  {f.icon}
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {site.christmas && <ChristmasSection cart={cart} onChange={changeQty} />}

          {site.posno && (
            <section id="posno" className="section posno">
              <h2 className="section-title">Posno meni</h2>
              <p className="posno-subtitle">Fastemeny</p>
              <Reveal>
                <MenuSection category={posnoMenu} cart={cart} onChange={changeQty} showTitle={false} />
              </Reveal>
            </section>
          )}

          <section id="meny" className="section">
            <h2 className="section-title">Erbjudan / Ponuda</h2>
            <p className="section-lead">
              Tryck på + för att lägga till i din beställning.
            </p>
            {menu.map((category, i) => (
              <Reveal key={category.id} delay={i * 60}>
                <MenuSection
                  category={category}
                  cart={cart}
                  onChange={changeQty}
                />
              </Reveal>
            ))}
          </section>

          <section id="instagram" className="section">
            <WheatDoodle className="section-doodle" size={56} />
            <h2 className="section-title">Från vårt kök</h2>
            <p className="section-lead">Senaste nytt från Instagram</p>
            <Reveal>
              <InstagramSlider />
            </Reveal>
            {gallery.length > 0 && <Gallery />}
          </section>

          <OrderForm
            lines={lines}
            total={total}
            onChange={changeQty}
            onClear={() => setCart({})}
          />
        </main>

        <Footer />
      </div>

      {count > 0 && (
        <a href="#bestall" className="order-bar">
          <span>
            {count} {count === 1 ? "vara" : "varor"} · {total} kr
          </span>
          <strong>Till beställning →</strong>
        </a>
      )}
    </>
  );
}
