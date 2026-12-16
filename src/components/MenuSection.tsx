import type { MenuCategory } from "../data/menu";
import type { Cart } from "../App";
import Stepper from "./Stepper";

type Props = {
  category: MenuCategory;
  cart: Cart;
  onChange: (id: string, delta: number) => void;
  showTitle?: boolean;
};

export default function MenuSection({ category, cart, onChange, showTitle = true }: Props) {
  return (
    <div className="category">
      {showTitle && (
        <h3 className="category-title">
          {category.title}/{category.subtitle}:
        </h3>
      )}
      <ul className="items">
        {category.items.map((item) => (
          <li key={item.id} className={`item${cart[item.id] ? " selected" : ""}`}>
            <div className="item-text">
              <span className="item-name">{item.name}</span>
              {item.description && <span className="item-desc">{item.description}</span>}
            </div>
            <div className="item-side">
              <span className="item-price">
                {item.price}kr<small>/{item.unit}</small>
              </span>
              <Stepper
                qty={cart[item.id] ?? 0}
                unit={item.unit}
                label={item.name}
                onChange={(d) => onChange(item.id, d)}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
