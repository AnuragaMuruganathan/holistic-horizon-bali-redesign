"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#retreats", label: "Retreats", id: "retreats" },
  { href: "#stay", label: "Stay", id: "stay" },
  { href: "#wellness", label: "Wellness", id: "wellness" },
  { href: "#nutrition", label: "Nutrition", id: "nutrition" },
  { href: "#experiences", label: "Experiences", id: "experiences" },
  { href: "#gallery", label: "Gallery", id: "gallery" },
];

function Brand() {
  return (
    <span className="brand">
      <Image src="/images/lotus.png" alt="" width={480} height={323} priority className="brand-mark" />
      <span className="brand-copy">
        <span>Holistic Horizon</span>
        <small>Retreat Center Bali</small>
      </span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const firstMobileLink = useRef<HTMLAnchorElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    firstMobileLink.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        requestAnimationFrame(() => menuButton.current?.focus());
      }
      if (event.key === "Tab") {
        const menu = document.getElementById("mobile-navigation");
        const focusable = [menuButton.current, ...(menu?.querySelectorAll<HTMLAnchorElement>("a") || [])]
          .filter((element): element is HTMLAnchorElement | HTMLButtonElement => Boolean(element));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1100) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const closeMenu = () => {
    document.body.style.overflow = "";
    setOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="brand-link" aria-label="Holistic Horizon Bali home" onClick={closeMenu}>
          <Brand />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} aria-current={active === link.id ? "location" : undefined}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="header-contact" href="#contact">Contact us</a>
        <button
          ref={menuButton}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-menu" aria-label="Mobile navigation">
          <a ref={firstMobileLink} href="#about" onClick={closeMenu}>Our story</a>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
          <a href="#contact" onClick={closeMenu}>Plan your stay</a>
        </nav>
      )}
    </header>
  );
}
