"use client";

import { useEffect, useState } from "react";

const tabs = [
  ["about", "About"],
  ["experience", "Experience"],
  ["work", "Work"],
  ["toolkit", "Toolkit"],
  ["contact", "Contact"],
] as const;

/** Sticky tab bar: hides while moving down the page, returns while moving up. */
export function Nav() {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    let lastY = window.scrollY;

    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      // Clamped so the bounce at either end on iOS and macOS is ignored.
      const y = Math.min(Math.max(window.scrollY, 0), max);

      if (y < 80) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY);
        lastY = y;
      }

      // The current tab is the last section to pass 40% of the way up the screen.
      const line = window.innerHeight * 0.4;
      let current: string = tabs[0][0];
      for (const [id] of tabs) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = id;
      }
      setActive(max > 0 && y >= max - 2 ? "contact" : current);
    }

    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <nav className={hidden ? "nav is-hidden" : "nav"} aria-label="Primary">
      <div className="nav__pill">
        {tabs.map(([id, label]) => (
          <a
            key={id}
            href={`#${id}`}
            className={id === active ? "is-active" : undefined}
            aria-current={id === active ? "location" : undefined}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
