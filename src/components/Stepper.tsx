type Props = {
  qty: number;
  unit: string;
  label: string;
  onChange: (delta: number) => void;
};

export default function Stepper({ qty, unit, label, onChange }: Props) {
  if (qty === 0) {
    return (
      <button className="add-btn" onClick={() => onChange(1)} aria-label={`Lägg till ${label}`}>
        +
      </button>
    );
  }
  return (
    <div className="stepper">
      <button onClick={() => onChange(-1)} aria-label={`Minska ${label}`}>
        −
      </button>
      <span aria-live="polite">
        {qty} {unit}
      </span>
      <button onClick={() => onChange(1)} aria-label={`Öka ${label}`}>
        +
      </button>
    </div>
  );
}
