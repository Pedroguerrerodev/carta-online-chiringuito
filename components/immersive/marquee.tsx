"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";

export function Marquee() {
  const { t } = useLanguage();
  const [duration, setDuration] = useState("40s");
  const items = t.marquee;
  const loop = [...items, ...items];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    const updateDuration = (matches: boolean) => {
      setDuration(matches ? "24s" : "40s");
    };

    updateDuration(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      updateDuration(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <section
      className="relative py-10 md:py-24 border-y border-border/30 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="marquee-track flex gap-8 md:gap-20 whitespace-nowrap"
        style={{ animationDuration: duration }}
      >
        {loop.map((item, i) => (
          <div key={i} className="flex items-center gap-8 md:gap-20 shrink-0">
            <span className="font-serif italic text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-foreground/90">
              {item}
            </span>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              className="text-accent shrink-0 md:w-7 md:h-7"
              aria-hidden="true"
            >
              <path
                d="M2 12c3 0 3-3 6-3s3 3 6 3 3-3 6-3 3 3 6 3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ))}
      </div>
    </section>
  );
}
