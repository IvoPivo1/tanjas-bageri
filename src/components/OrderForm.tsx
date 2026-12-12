import { useState } from "react";
import type { MenuItem } from "../data/menu";
import { site } from "../data/site";
import Stepper from "./Stepper";
import { PhoneIcon, SmsIcon } from "./Icons";

type Line = { item: MenuItem; qty: number };

type Props = {
  lines: Line[];
  total: number;
  onChange: (id: string, delta: number) => void;
  onClear: () => void;
};

export default function OrderForm({ lines, total, onChange, onClear }: Props) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  const message = [
    `Hej Tanja! Jag vill beställa:`,
    ...lines.map((l) => `- ${l.item.name}: ${l.qty} ${l.item.unit} (${l.item.price * l.qty} kr)`),
    `Totalt: ${total} kr`,
    date && `Önskat datum: ${date}`,
    note && `Övrigt: ${note}`,
    name && `Hälsningar, ${name}`,
  ]
    .filter(Boolean)
    .join("\n");

  // "?&body=" works on both iPhone and Android.
  const smsHref = `sms:${site.phoneE164}?&body=${encodeURIComponent(message)}`;

  return (
    <section id="bestall" className="section order">
      <h2 className="section-title">Din beställning</h2>

      {lines.length === 0 ? (
        <p className="section-lead">
          Du har inte valt något ännu. <a href="#meny">Gå till menyn</a> och tryck på +.
        </p>
      ) : (
        <>
          <ul className="items">
            {lines.map(({ item, qty }) => (
              <li key={item.id} className="item">
                <div className="item-text">
                  <span className="item-name">{item.name}</span>
                  <span className="item-price">{item.price * qty} kr</span>
                </div>
                <Stepper qty={qty} unit={item.unit} label={item.name} onChange={(d) => onChange(item.id, d)} />
              </li>
            ))}
          </ul>
          <p className="order-total">
            Totalt: <strong>{total} kr</strong>
          </p>

          <label className="field">
            Ditt namn
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </label>
          <label className="field">
            Önskat datum
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label className="field">
            Övrigt (t.ex. blandning, allergier)
            <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>

          <div className="links">
            <a className="link-btn primary" href={smsHref}>
              <SmsIcon /> Skicka beställning via SMS
            </a>
            <a className="link-btn" href={`tel:${site.phoneE164}`}>
              <PhoneIcon /> Eller ring {site.phoneDisplay}
            </a>
            <button className="text-btn" onClick={onClear}>
              Töm beställningen
            </button>
          </div>
          <p className="fine-print">
            Beställningen är bekräftad först när Tanja har svarat.
          </p>
        </>
      )}
    </section>
  );
}
