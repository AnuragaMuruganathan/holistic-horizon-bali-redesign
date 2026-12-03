"use client";

import { useEffect, useState } from "react";
import { ResponsiveImage } from "./ResponsiveImage";

const slides = [
  { name: "hero-pavilion", position: "center 48%" },
  { name: "hero-shala", position: "center 50%" },
  { name: "hero-garden", position: "center 52%" },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState([0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let decodePromise: Promise<void> | null = null;
    const next = (active + 1) % slides.length;
    const preload = new window.Image();
    const loadNext = () => {
      if (decodePromise) return;
      preload.src = `/images/${slides[next].name}-${window.innerWidth >= 1200 ? 1600 : 800}.webp`;
      decodePromise = preload.decode().catch(() => undefined);
    };
    const preloadTimer = window.setTimeout(loadNext, 4500);
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      loadNext();
      void decodePromise?.then(() => {
        if (cancelled) return;
        if (!preload.naturalWidth) {
          decodePromise = null;
          return;
        }
        setLoaded((current) => current.includes(next) ? current : [...current, next]);
        setActive(next);
      });
    }, 6500);
    return () => {
      cancelled = true;
      window.clearTimeout(preloadTimer);
      window.clearInterval(interval);
    };
  }, [active]);

  return (
    <section id="top" className="hero frame" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        {slides.map((slide, index) => (
          <div key={slide.name} className={`hero-slide ${index === active ? "is-active" : ""}`}>
            {loaded.includes(index) && (
              <ResponsiveImage
                name={slide.name}
                alt=""
                sizes="(min-width: 1024px) 64vw, 100vw"
                priority={index === 0}
                objectPosition={slide.position}
              />
            )}
          </div>
        ))}
      </div>
      <div className="hero-copy">
        <h1 id="hero-title">A boutique<br />wellness retreat</h1>
        <p>Wellness for body, mind and soul among Bali’s rice fields, with Mount Batur on the horizon.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#retreats">Host your retreat</a>
          <a className="text-link" href="#stay">Explore your stay</a>
        </div>
        <div className="hero-note">
          <img src="/images/lotus.png" alt="" width={480} height={323} />
          <p>Personal retreats, meaningful gatherings and heartfelt Balinese hospitality.</p>
        </div>
      </div>
    </section>
  );
}
