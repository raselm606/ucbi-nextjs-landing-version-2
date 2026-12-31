"use client";

import { useEffect, useRef, useState } from "react";
import styles from "@/components/sections/EtfSectionChooser/EtfSectionChooser.module.css";
import navStyles from "./FloatingSectionNav.module.css";

function getSection(id) {
  const target = document.getElementById(id);
  if (!target) return null;
  return target.closest("section") || target;
}

export default function FloatingSectionNav({ destinations, label = "Page sections", basePath = "" }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const rootRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (basePath) return undefined;
    const update = () => {
      let current = "";
      for (const { id } of destinations) {
        const section = getSection(id);
        if (section && section.getBoundingClientRect().top <= 110) current = id;
      }
      setActive(current);
    };
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => { frame = 0; update(); });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, [destinations, basePath]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const navigate = (event, id) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const section = getSection(id);
    if (!section) return;
    event.preventDefault();
    const top = section.getBoundingClientRect().top + window.scrollY - 88;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.history.pushState(null, "", `#${id}`);
    window.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
    setActive(id);
    setOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  };

  return <div ref={rootRef} className={`${styles.section_nav} ${navStyles.nav}`}>
    {open && <nav className={styles.section_menu} aria-label={label}>
      <span className={styles.menu_heading}>JUMP TO SECTION</span>
      {destinations.map(({ id, title, href }, index) => <a key={id} href={href || `${basePath}#${id}`}
        className={`${styles.menu_item} ${active === id ? styles.menu_item_active : ""}`}
        aria-current={active === id ? "location" : undefined} onClick={basePath || href ? () => setOpen(false) : (event) => navigate(event, id)}>
        <span className={styles.menu_number}>{String(index + 1).padStart(2, "0")}</span>
        <span>{title}</span>
        <span className={styles.menu_arrow} aria-hidden="true">↗</span>
      </a>)}
    </nav>}
    <button ref={toggleRef} type="button" className={styles.section_nav_toggle}
      onClick={() => setOpen((value) => !value)} aria-expanded={open}
      aria-label={open ? "Close section navigation" : "Open section navigation"}>
      <span className={styles.toggle_icon} aria-hidden="true">{open ? "×" : "☷"}</span>
      <span>Sections</span><span className={styles.toggle_chevron} aria-hidden="true">{open ? "⌄" : "⌃"}</span>
    </button>
  </div>;
}
