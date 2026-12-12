import { gallery } from "../data/gallery";

export default function Gallery() {
  return (
    <section id="koket" className="section">
      <h2 className="section-title">Från köket</h2>
      {gallery.length === 0 ? (
        <p className="section-lead">Bilder och videor från bakningen kommer snart! 🥐</p>
      ) : (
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
      )}
    </section>
  );
}
