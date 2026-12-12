import { useRef, useState } from "react";
import { instagramPosts } from "../data/instagram";
import { site } from "../data/site";
import { InstagramIcon } from "./Icons";

// Turns a normal post/reel link into Instagram's official embed address.
function toEmbedUrl(url: string): string | null {
  const m = url.match(/instagram\.com\/(?:[^/]+\/)?(p|reel|tv)\/([A-Za-z0-9_-]+)/);
  return m ? `https://www.instagram.com/${m[1]}/${m[2]}/embed/` : null;
}

export default function InstagramSlider() {
  const embeds = instagramPosts.map(toEmbedUrl).filter((u): u is string => u !== null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const slideWidth = () => {
    const first = trackRef.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + 14 : 1; // 14 = gap
  };

  const goTo = (i: number) => {
    const index = Math.max(0, Math.min(embeds.length - 1, i));
    trackRef.current?.scrollTo({ left: index * slideWidth(), behavior: "smooth" });
  };

  const onScroll = () => {
    if (trackRef.current) setActive(Math.round(trackRef.current.scrollLeft / slideWidth()));
  };

  const followLink = site.socials.instagram && (
    <a className="link-btn instagram-solid" href={site.socials.instagram} target="_blank" rel="noreferrer">
      <InstagramIcon /> Följ {site.socials.instagramLabel}
    </a>
  );

  if (embeds.length === 0) {
    return (
      <div className="ig-empty">
        <p>Bakom kulisserna, nybakat och dagens erbjudanden – allt finns på vårt Instagram.</p>
        {followLink}
      </div>
    );
  }

  return (
    <div className="ig">
      <div className="ig-track" ref={trackRef} onScroll={onScroll}>
        {embeds.map((src, i) => (
          <div className="ig-slide" key={src}>
            <iframe
              src={src}
              title={`Instagram-inlägg ${i + 1}`}
              loading="lazy"
              allow="encrypted-media"
            />
          </div>
        ))}
      </div>

      {embeds.length > 1 && (
        <div className="ig-controls">
          <button onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Föregående">
            ‹
          </button>
          <div className="ig-dots">
            {embeds.map((src, i) => (
              <button
                key={src}
                className={i === active ? "on" : ""}
                onClick={() => goTo(i)}
                aria-label={`Visa inlägg ${i + 1}`}
              />
            ))}
          </div>
          <button onClick={() => goTo(active + 1)} disabled={active === embeds.length - 1} aria-label="Nästa">
            ›
          </button>
        </div>
      )}

      {followLink}
    </div>
  );
}
