import { gallery } from "../data/gallery";

// Your own pictures and videos (from public/gallery). Only shown when the list isn't empty.
export default function Gallery() {
  return (
    <div className="gallery">
      {gallery.map((g) => (
        <figure key={g.src} className="gallery-item">
          {g.type === "image" ? (
            <img src={g.src} alt={g.caption ?? ""} loading="lazy" />
          ) : (
            <video src={g.src} controls playsInline preload="metadata" />
          )}
          {g.caption && <figcaption>{g.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
