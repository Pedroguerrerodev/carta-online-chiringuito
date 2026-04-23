"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";

export function Hero() {
  const { t, locale } = useLanguage();
  const wrapRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // Replay reveal animation when locale changes
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const chars = wrap.querySelectorAll<HTMLElement>(".char");
    chars.forEach((char) => char.classList.remove("in"));
    // Force reflow
    void wrap.offsetHeight;
    chars.forEach((char, i) => {
      window.setTimeout(() => char.classList.add("in"), 120 + i * 18);
    });

    const bg = bgRef.current;
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const opacity = Math.max(0, 1 - scrolled / 700);
      const translate = scrolled * 0.25;
      wrap.style.opacity = String(opacity);
      wrap.style.transform = `translateY(${translate}px)`;
      if (bg) {
        bg.style.transform = `translateY(${scrolled * 0.12}px) scale(${
          1 + scrolled * 0.00012
        })`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [locale]);

  const renderChars = (text: string, startOffset = 0) => {
    return text.split("").map((char, i) => (
      <span
        key={`${text}-${i}`}
        className="char"
        style={{ transitionDelay: `${(startOffset + i) * 18}ms` }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <section
      className="relative min-h-[100svh] w-full flex items-center justify-center px-5 md:px-8 pt-24 pb-32 md:py-0 overflow-hidden"
      aria-label={t.hero.label}
    >
      {/* Background sea image */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src="/mardeluz/hero-mar.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.32]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
      </div>

      <div
        ref={wrapRef}
        className="relative w-full max-w-[1500px] mx-auto will-change-transform"
      >
        {/* Small label */}
        <div className="text-[9px] md:text-[10px] tracking-[0.35em] md:tracking-[0.4em] uppercase text-muted-foreground mb-8 md:mb-16 text-center flex items-center justify-center gap-3 md:gap-4">
          <span className="w-6 md:w-8 h-px bg-muted-foreground/50" />
          <span className="whitespace-nowrap">
            {renderChars(t.hero.label, 0)}
          </span>
          <span className="w-6 md:w-8 h-px bg-muted-foreground/50" />
        </div>

        {/* Main title */}
        <h1 className="text-center leading-[0.92] md:leading-[0.85] tracking-tight">
          <span className="block font-sans font-light text-[clamp(2.25rem,11vw,11rem)] overflow-hidden">
            {renderChars(t.hero.line1, 4)}
          </span>
          <span className="block font-serif italic text-[clamp(2.25rem,12.5vw,13rem)] text-accent overflow-hidden -mt-0.5 md:-mt-5">
            {renderChars(t.hero.line2, 14)}
          </span>
          <span className="block font-sans font-light text-[clamp(2.25rem,11vw,11rem)] overflow-hidden -mt-0.5 md:-mt-4">
            {renderChars(t.hero.line3, 30)}
          </span>
          <span className="block font-serif italic text-[clamp(2.25rem,11vw,11rem)] overflow-hidden -mt-0.5 md:-mt-4 text-foreground/80">
            {renderChars(t.hero.line4, 40)}
          </span>
        </h1>

        {/* Subtitle row */}
        <div className="mt-10 md:mt-20 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 md:gap-8 max-w-5xl mx-auto">
          <p className="text-sm md:text-base text-muted-foreground max-w-sm leading-relaxed">
            {t.hero.subtitle}
          </p>
          <div className="flex items-end justify-between md:justify-end gap-8 md:gap-10 w-full md:w-auto">
            <div className="flex flex-col gap-1 text-[9px] md:text-[10px] tracking-[0.25em] uppercase">
              <span className="text-muted-foreground">{t.hero.season}</span>
              <span className="font-medium">{t.hero.seasonValue}</span>
            </div>
            <div className="flex flex-col gap-1 text-[9px] md:text-[10px] tracking-[0.25em] uppercase text-right">
              <span className="text-muted-foreground">
                {locale === "es" ? "Cocina" : "Kitchen"}
              </span>
              <span className="font-medium">
                {locale === "es" ? "12:30 — 00:30" : "12:30 — 00:30"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex-col items-center gap-3 hidden md:flex">
        <span className="text-[9px] tracking-[0.4em] uppercase text-muted-foreground">
          {t.hero.scroll}
        </span>
        <div className="w-px h-14 bg-gradient-to-b from-muted-foreground/70 to-transparent" />
      </div>
    </section>
  );
}
