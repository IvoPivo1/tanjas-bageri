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

export const TreeDoodle = ({ className, size = 80 }: Props) => (
  <svg {...base(size, className)}>
    <path d="M50 6 L53 13 L60 13 L54 17 L56 24 L50 20 L44 24 L46 17 L40 13 L47 13 Z" />
    <path d="M50 26 L32 48 H42 L24 70 H36 L16 86 H84 L64 70 H76 L58 48 H68 Z" />
    <path d="M44 86 V96 H56 V86" />
    <circle cx="44" cy="52" r="2.5" />
    <circle cx="58" cy="62" r="2.5" />
    <circle cx="38" cy="76" r="2.5" />
    <circle cx="62" cy="79" r="2.5" />
    <path d="M36 62 C46 66 54 58 64 56" strokeDasharray="3 4" />
  </svg>
);

export const StarDoodle = ({ className, size = 80 }: Props) => (
  <svg {...base(size, className)}>
    <path d="M50 8 C53 22 56 32 60 37 C68 38 80 38 92 39 C82 47 74 54 69 59 C72 70 75 80 77 92 C67 85 58 79 50 75 C42 79 33 85 23 92 C25 80 28 70 31 59 C26 54 18 47 8 39 C20 38 32 38 40 37 C44 32 47 22 50 8 Z" />
    <path d="M50 44 L53 50 L50 56 L47 50 Z" />
    <path d="M84 12 V22 M79 17 H89" />
    <path d="M14 76 V84 M10 80 H18" />
  </svg>
);

export const SnowflakeDoodle = ({ className, size = 80 }: Props) => (
  <svg {...base(size, className)}>
    {[0, 60, 120].map((r) => (
      <g key={r} transform={`rotate(${r} 50 50)`}>
        <path d="M50 8 V92" />
        <path d="M42 16 L50 24 L58 16 M42 84 L50 76 L58 84" />
        <path d="M44 32 L50 38 L56 32 M44 68 L50 62 L56 68" />
      </g>
    ))}
    <circle cx="50" cy="50" r="5" />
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
