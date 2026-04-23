"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage, interpolate } from "@/lib/i18n";

export function About() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const bigTextRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bigEl = bigTextRef.current;
    const imgEl = imgRef.current;

    const handleScroll = () => {
      if (bigEl) {
        const rect = bigEl.getBoundingClientRect();
        const progress = 1 - rect.top / window.innerHeight;
        const x = Math.max(-35, Math.min(35, progress * 50 - 25));
        bigEl.style.transform = `translateX(${x}%)`;
      }
      if (imgEl) {
        const rect = imgEl.getBoundingClientRect();
        const progress = (window.innerHeight - rect.top) / window.innerHeight;
        const y = Math.max(-50, Math.min(50, progress * 70 - 35));
        imgEl.style.transform = `translateY(${y}px) scale(1.08)`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const paragraphNodes = interpolate(t.about.paragraph, {
    a1: (
      <span className="font-serif italic text-accent">
        {t.about.paragraphAccent1}
      </span>
    ),
    a2: <span className="font-serif italic">{t.about.paragraphAccent2}</span>,
  });

  const quoteNodes = interpolate(t.about.quote, {
    acc: <span className="text-accent">{t.about.quoteAccent}</span>,
  });

  return (
    <section
      id="historia"
      ref={sectionRef}
      className="relative py-24 md:py-48 px-5 md:px-16 lg:px-24 overflow-hidden scroll-mt-24 md:scroll-mt-0"
    >
      {/* Section intro */}
      <div className="max-w-[1500px] mx-auto mb-16 md:mb-32">
        <div className="flex items-baseline justify-between mb-4 md:mb-6">
          <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground">
            {t.about.section}
          </span>
          <span className="text-[9px] md:text-[10px] tracking-[0.35em] uppercase text-muted-foreground hidden md:block">
            {t.about.since}
          </span>
        </div>

        <div className="grid md:grid-cols-12 gap-4 md:gap-16">
          <div className="md:col-span-4">
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground">
              {t.about.ourHouse}
            </span>
          </div>
          <div className="md:col-span-8">
            <p className="text-xl md:text-3xl lg:text-4xl leading-[1.25] md:leading-[1.2] tracking-tight font-sans font-light">
              {paragraphNodes}
            </p>
          </div>
        </div>
      </div>

      {/* Parallax image + quote */}
      <div className="max-w-[1500px] mx-auto grid md:grid-cols-12 gap-8 md:gap-16 mb-24 md:mb-48">
        <div className="md:col-span-7 relative h-[55vh] md:h-[80vh] overflow-hidden">
          <div ref={imgRef} className="absolute inset-0 will-change-transform">
            <Image
              src="/mardeluz/barco-pesca.jpg"
              alt="Barca de pesca tradicional malagueña al amanecer"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-5 flex flex-col justify-end gap-5 md:gap-8">
          <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground">
            {t.about.philosophy}
          </span>
          <blockquote className="text-2xl md:text-4xl lg:text-5xl font-serif italic leading-[1.2] md:leading-[1.15] tracking-tight">
            {quoteNodes}
          </blockquote>
          <cite className="not-italic text-[10px] md:text-xs tracking-[0.25em] md:tracking-[0.3em] uppercase text-muted-foreground">
            {t.about.quoteAuthor}
          </cite>
        </div>
      </div>

      {/* Big moving text */}
      <div
        ref={bigTextRef}
        className="whitespace-nowrap my-16 md:my-40 will-change-transform"
      >
        <span className="font-serif italic text-[22vw] md:text-[17vw] leading-none text-foreground/5 select-none">
          {t.about.bigText}
        </span>
      </div>

      {/* Values */}
      <div className="max-w-[1500px] mx-auto mb-20 md:mb-40">
        <div className="grid md:grid-cols-12 gap-4 md:gap-16 mb-8 md:mb-12">
          <div className="md:col-span-4">
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground">
              {t.about.howWeCook}
            </span>
          </div>
        </div>

        <div className="border-t border-border/40">
          {t.about.values.map((v) => (
            <div
              key={v.num}
              className="group grid grid-cols-12 items-baseline gap-3 md:gap-4 py-5 md:py-8 border-b border-border/40 transition-colors hover:bg-foreground/[0.02]"
            >
              <span className="col-span-2 md:col-span-1 text-[10px] text-muted-foreground font-mono">
                {v.num}
              </span>
              <h3 className="col-span-10 md:col-span-6 text-lg md:text-4xl tracking-tight font-sans font-light leading-tight">
                {v.title}
              </h3>
              <p className="col-start-3 col-span-10 md:col-span-5 md:col-start-auto text-[11px] md:text-sm text-muted-foreground md:text-right font-mono tracking-wide mt-1 md:mt-0">
                {v.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="max-w-[1500px] mx-auto">
        <div className="grid md:grid-cols-12 gap-4 md:gap-16 mb-8 md:mb-12">
          <div className="md:col-span-4">
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground">
              {t.about.journey}
            </span>
          </div>
        </div>

        <div className="border-t border-border/40">
          {t.about.timeline.map((t) => (
            <div
              key={t.year}
              className="grid grid-cols-12 items-baseline gap-3 md:gap-4 py-5 md:py-6 border-b border-border/40"
            >
              <span className="col-span-3 md:col-span-2 text-[13px] md:text-sm font-mono text-accent">
                {t.year}
              </span>
              <h4 className="col-span-9 md:col-span-7 text-[15px] md:text-xl font-sans font-light">
                {t.event}
              </h4>
              <span className="col-start-4 col-span-9 md:col-start-auto md:col-span-3 text-[10px] md:text-xs tracking-widest uppercase text-muted-foreground md:text-right font-serif italic mt-1 md:mt-0">
                {t.place}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
