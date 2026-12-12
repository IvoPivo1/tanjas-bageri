import { useMemo, useState } from "react";
import { menu } from "./data/menu";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import Gallery from "./components/Gallery";
import OrderForm from "./components/OrderForm";
import Footer from "./components/Footer";

export type Cart = Record<string, number>;

const allItems = menu.flatMap((c) => c.items);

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
      <Hero />
      <main>
        <section id="meny" className="section">
          <h2 className="section-title">Meny</h2>
          <p className="section-lead">Tryck på + för att lägga till i din beställning.</p>
          {menu.map((category) => (
            <MenuSection key={category.id} category={category} cart={cart} onChange={changeQty} />
          ))}
        </section>

        <Gallery />

        <OrderForm lines={lines} total={total} onChange={changeQty} onClear={() => setCart({})} />
      </main>
      <Footer />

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
