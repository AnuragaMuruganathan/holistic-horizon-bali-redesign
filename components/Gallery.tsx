"use client";

import { type TouchEvent, useEffect, useRef, useState } from "react";
import { galleryItems } from "@/lib/content";
import { ResponsiveImage } from "./ResponsiveImage";

export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const [position, setPosition] = useState(0);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const ignoreClick = useRef(false);

  const slide = (direction: number) => {
    setPosition((current) => (current + direction + galleryItems.length) % galleryItems.length);
  };
  const open = (index: number, element: HTMLElement) => {
    if (ignoreClick.current) {
      ignoreClick.current = false;
      return;
    }
    trigger.current = element;
    setSelected(index);
  };
  const close = () => setSelected(null);
  const move = (direction: number) => {
    setSelected((current) => current === null ? null : (current + direction + galleryItems.length) % galleryItems.length);
  };
  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const distanceX = touch.clientX - start.x;
    const distanceY = touch.clientY - start.y;
    if (Math.abs(distanceX) < 45 || Math.abs(distanceX) < Math.abs(distanceY)) return;
    ignoreClick.current = true;
    slide(distanceX < 0 ? 1 : -1);
    window.setTimeout(() => { ignoreClick.current = false; }, 350);
  };

  useEffect(() => {
    if (selected === null) {
      trigger.current?.focus();
      return;
    }
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "Tab") {
        const dialog = document.getElementById("gallery-dialog");
        const buttons = dialog?.querySelectorAll<HTMLButtonElement>("button");
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <>
      <div className="gallery-layout" inert={selected !== null}>
        <div className="gallery-title">
          <h2 id="gallery-title">Gallery</h2>
          <p>Spaces for movement, rest, nourishment and connection.</p>
          <div className="gallery-controls">
            <button type="button" aria-label="Previous gallery image" onClick={() => slide(-1)}>Previous</button>
            <button type="button" aria-label="Next gallery image" onClick={() => slide(1)}>Next</button>
          </div>
        </div>
        <div
          className="gallery-viewport"
          role="region"
          aria-roledescription="carousel"
          aria-label="Venue gallery"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              slide(-1);
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              slide(1);
            }
          }}
          onTouchStart={(event) => {
            touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
          }}
          onTouchEnd={onTouchEnd}
        >
          <div className="gallery-track" style={{ transform: `translateX(-${position * 100}%)` }}>
            {galleryItems.map((item, index) => (
              <button
                key={`${item.image}-${index}`}
                className="gallery-slide"
                type="button"
                tabIndex={index === position ? 0 : -1}
                aria-hidden={index !== position}
                onClick={(event) => open(index, event.currentTarget)}
                aria-label={`View ${item.alt}`}
              >
                <ResponsiveImage name={item.image} alt={item.alt} sizes="(min-width: 1024px) 65vw, 100vw" />
              </button>
            ))}
          </div>
          <span className="sr-only" aria-live="polite">{galleryItems[position].alt}</span>
        </div>
      </div>
      {selected !== null && (
        <div id="gallery-dialog" className="lightbox" role="dialog" aria-modal="true" aria-label={galleryItems[selected].alt} onMouseDown={(event) => {
          if (event.target === event.currentTarget) close();
        }}>
          <button ref={closeButton} className="lightbox-close" type="button" aria-label="Close gallery" onClick={close}>Close</button>
          <div className="lightbox-image">
            <ResponsiveImage name={galleryItems[selected].image} alt={galleryItems[selected].alt} sizes="90vw" priority />
          </div>
          <div className="lightbox-actions">
            <button type="button" onClick={() => move(-1)}>Previous</button>
            <button type="button" onClick={() => move(1)}>Next</button>
          </div>
        </div>
      )}
    </>
  );
}
