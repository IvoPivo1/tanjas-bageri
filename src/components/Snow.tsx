// Gentle falling snow over the page. Pure CSS; hidden for visitors who turn off animations.

// Fixed "random" values so the snow looks the same on every render.
const flakes = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 4 + ((i * 7) % 6),
  duration: 9 + ((i * 5) % 9),
  delay: -((i * 3.7) % 18),
  drift: ((i % 5) - 2) * 14,
}));

export default function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            ["--drift" as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
