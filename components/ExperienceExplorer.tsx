"use client";

import { useState } from "react";
import { baliExperiences, inHouseExperiences } from "@/lib/content";
import { ResponsiveImage } from "./ResponsiveImage";

export function ExperienceExplorer() {
  const [category, setCategory] = useState<"retreat" | "bali">("retreat");
  const [selection, setSelection] = useState({ retreat: 0, bali: 0 });
  const items = category === "retreat" ? inHouseExperiences : baliExperiences;
  const active = selection[category];
  const experience = items[active];

  const selectCategory = (value: "retreat" | "bali") => setCategory(value);

  return (
    <div className="experience-layout">
      <div className="experience-heading">
        <h2 id="experiences-title">Experiences</h2>
        <div className="category-switch" aria-label="Experience location">
          <button type="button" aria-pressed={category === "retreat"} onClick={() => selectCategory("retreat")}>Within the retreat</button>
          <button type="button" aria-pressed={category === "bali"} onClick={() => selectCategory("bali")}>Around Bali</button>
        </div>
      </div>
      <div className="experience-browser">
        <div className="experience-list" aria-label={category === "retreat" ? "In-house experiences" : "Bali experiences"}>
          {items.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={active === index}
              onClick={() => setSelection((current) => ({ ...current, [category]: index }))}
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="experience-media media-reveal" key={experience.image}>
          <ResponsiveImage name={experience.image} alt={experience.alt} sizes="(min-width: 1024px) 40vw, 100vw" />
        </div>
        <div className="experience-copy" aria-live="polite">
          <h3>{experience.name}</h3>
          <p>{experience.description}</p>
          <a className="text-link" href="#contact">Add this to your stay</a>
        </div>
      </div>
    </div>
  );
}
