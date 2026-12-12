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

// Orders must be placed at least this many days ahead.
const DAYS_AHEAD = 7;

// Today + DAYS_AHEAD in the visitor's local time, as "YYYY-MM-DD" (the format date inputs use).
function earliestDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + DAYS_AHEAD);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// "2026-12-19" → "lördag 19 december"
const prettyDate = (iso: string) =>
  new Date(`${iso}T12:00`).toLocaleDateString("sv-SE", { weekday: "long", day: "numeric", month: "long" });

export default function OrderForm({ lines, total, onChange, onClear }: Props) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  const minDate = earliestDate();
  const tooEarly = date !== "" && date < minDate;

  const message = [
    `Hej Tanja! Jag vill beställa:`,
    ...lines.map((l) => `- ${l.item.name}: ${l.qty} ${l.item.unit} (${l.item.price * l.qty} kr)`),
    `Totalt: ${total} kr`,
    date && `Önskat datum: ${prettyDate(date)}`,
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
            <input
              type="date"
              value={date}
              min={minDate}
              onChange={(e) => setDate(e.target.value)}
              aria-invalid={tooEarly}
            />
            {tooEarly ? (
              <span className="field-error">
                Beställ minst en vecka i förväg – välj {prettyDate(minDate)} eller senare.
              </span>
            ) : (
              <span className="field-hint">Tidigast {prettyDate(minDate)} (minst en vecka i förväg)</span>
            )}
          </label>
          <label className="field">
            Övrigt (t.ex. blandning, allergier)
            <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
          </label>

          <div className="links">
            <a
              className="link-btn primary"
              href={smsHref}
              aria-disabled={tooEarly}
              onClick={(e) => tooEarly && e.preventDefault()}
            >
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
