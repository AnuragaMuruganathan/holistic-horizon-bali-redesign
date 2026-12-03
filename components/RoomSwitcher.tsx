"use client";

import { KeyboardEvent, useRef, useState } from "react";
import { rooms } from "@/lib/content";
import { ResponsiveImage } from "./ResponsiveImage";

export function RoomSwitcher() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const room = rooms[active];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (active + (event.key === "ArrowRight" ? 1 : -1) + rooms.length) % rooms.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="stay-layout">
      <div className="room-tabs" role="tablist" aria-label="Accommodation types" onKeyDown={onKeyDown}>
        {rooms.map((item, index) => (
          <button
            key={item.name}
            ref={(element) => { tabs.current[index] = element; }}
            id={`room-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="room-panel"
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div id="room-panel" className="room-panel" role="tabpanel" aria-labelledby={`room-tab-${active}`}>
        <div className="room-media media-reveal" key={room.image}>
          <ResponsiveImage name={room.image} alt={room.alt} sizes="(min-width: 1024px) 55vw, 100vw" />
        </div>
        <div className="room-copy">
          <h3>{room.name}</h3>
          <p>{room.summary}</p>
          <ul>
            {room.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          <a className="text-link" href="#contact">Ask about this stay</a>
        </div>
      </div>
    </div>
  );
}
