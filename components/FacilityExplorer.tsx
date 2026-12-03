"use client";

import { KeyboardEvent, useRef, useState } from "react";
import { facilities } from "@/lib/content";
import { ResponsiveImage } from "./ResponsiveImage";

const images = ["hero-pavilion", "wellness-dome", "wellness-shala", "wellness-studio"];

export function FacilityExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const facility = facilities[active];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const next = (active + (event.key === "ArrowDown" ? 1 : -1) + facilities.length) % facilities.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="facility-layout">
      <div className="facility-tabs" role="tablist" aria-label="Wellness facilities" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {facilities.map((item, index) => (
          <button
            key={item.name}
            ref={(element) => { tabs.current[index] = element; }}
            id={`facility-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="facility-panel"
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="facility-media media-reveal" key={images[active]}>
        <ResponsiveImage name={images[active]} alt={facility.alt} sizes="(min-width: 1024px) 48vw, 100vw" />
      </div>
      <div id="facility-panel" className="facility-copy" role="tabpanel" aria-labelledby={`facility-tab-${active}`}>
        <h3>{facility.name}</h3>
        <p>{facility.description}</p>
        <p className="facility-detail">{facility.detail}</p>
        <a className="text-link light-link" href="#contact">Plan your practice</a>
      </div>
    </div>
  );
}
