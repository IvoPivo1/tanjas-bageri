// Hand-drawn style line illustrations, in the spirit of the sketches on the printed menu.

type Props = { className?: string; size?: number };

const base = (size: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 100 100",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className,
  "aria-hidden": true,
});

export const CakeDoodle = ({ className, size = 80 }: Props) => (
  <svg {...base(size, className)}>
    <path d="M8 58 L58 30 L92 48 L42 78 Z" />
    <path d="M8 58 V74 L42 94 V78" />
    <path d="M42 94 L92 64 V48" />
    <path d="M8 66 L42 86 L92 56" strokeDasharray="3 4" />
    <path d="M20 58 C26 54 30 60 36 56 C42 52 46 58 52 54" />
    <circle cx="60" cy="38" r="6" />
    <path d="M60 32 C62 26 66 22 70 21" />
  </svg>
);

export const BunDoodle = ({ className, size = 80 }: Props) => (
  <svg {...base(size, className)}>
    <path d="M14 70 C8 42 32 18 50 18 C68 18 92 42 86 70 C70 80 30 80 14 70 Z" />
    <path d="M50 18 C42 34 40 56 43 76" />
    <path d="M50 18 C58 34 60 56 57 76" />
    <path d="M32 24 C24 38 23 58 28 74" />
    <path d="M68 24 C76 38 77 58 72 74" />
    <path d="M4 78 L50 94 L96 78" />
  </svg>
);

export const WheatDoodle = ({ className, size = 80 }: Props) => (
  <svg {...base(size, className)}>
    <path d="M50 96 V14" />
    {[24, 40, 56, 72].map((y) => (
      <g key={y}>
        <path d={`M50 ${y + 8} C40 ${y + 6} 34 ${y - 4} 36 ${y - 9} C45 ${y - 7} 50 ${y} 50 ${y + 8}`} />
        <path d={`M50 ${y + 8} C60 ${y + 6} 66 ${y - 4} 64 ${y - 9} C55 ${y - 7} 50 ${y} 50 ${y + 8}`} />
      </g>
    ))}
    <path d="M50 14 C46 8 48 4 50 2 C52 4 54 8 50 14" />
  </svg>
);
