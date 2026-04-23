"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, motion, useMotionValue } from "framer-motion";
import { useLanguage } from "@/lib/i18n";

const images = [
  "/mardeluz/espeto-sardinas.jpg",
  "/mardeluz/plato-mariscos.jpg",
  "/mardeluz/ambiente-terraza.jpg",
  "/mardeluz/plato-arroz.jpg",
  "/mardeluz/plato-pescado.jpg",
  "/mardeluz/plato-cocktail.jpg",
];

export function Showcase() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const mobileViewportRef = useRef<HTMLDivElement>(null);
  const [mobileDragLimit, setMobileDragLimit] = useState(0);
  const [mobileCardWidth, setMobileCardWidth] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const mobileX = useMotionValue(0);

  useEffect(() => {
    const container = containerRef.current;
    const track = desktopTrackRef.current;
    if (!container || !track) return;

    // Disable JS parallax on mobile — use native horizontal scroll instead
    const mql = window.matchMedia("(min-width: 768px)");
    let enabled = mql.matches;

    const handleScroll = () => {
      if (!enabled) {
        track.style.transform = "";
        return;
      }
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height + vh;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / total));
      const maxTranslate = track.scrollWidth - window.innerWidth;
      track.style.transform = `translateX(${-progress * maxTranslate * 0.85}px)`;
    };

    const handleMediaChange = (e: MediaQueryListEvent) => {
      enabled = e.matches;
      handleScroll();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    mql.addEventListener("change", handleMediaChange);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      mql.removeEventListener("change", handleMediaChange);
    };
  }, []);

  useEffect(() => {
    const viewport = mobileViewportRef.current;
    if (!viewport) return;

    const track = viewport.querySelector(
      "[data-mobile-track]",
    ) as HTMLDivElement | null;
    const firstCard = viewport.querySelector(
      "[data-mobile-card]",
    ) as HTMLDivElement | null;
    if (!track || !firstCard) return;

    const updateMetrics = () => {
      const viewportWidth = viewport.clientWidth;
      const trackWidth = track.scrollWidth;
      const gap = parseFloat(
        window.getComputedStyle(track).columnGap ||
          window.getComputedStyle(track).gap ||
          "0",
      );
      setMobileDragLimit(Math.max(trackWidth - viewportWidth, 0));
      setMobileCardWidth(firstCard.offsetWidth + gap);
    };

    updateMetrics();

    const resizeObserver = new ResizeObserver(updateMetrics);
    resizeObserver.observe(viewport);
    resizeObserver.observe(track);

    return () => resizeObserver.disconnect();
  }, [t.showcase.items.length]);

  useEffect(() => {
    if (!mobileCardWidth) return;

    const controls = animate(mobileX, -mobileIndex * mobileCardWidth, {
      type: "spring",
      stiffness: 220,
      damping: 28,
      mass: 0.9,
    });

    return () => controls.stop();
  }, [mobileCardWidth, mobileIndex, mobileX]);

  useEffect(() => {
    const minX = -mobileDragLimit;
    const currentX = mobileX.get();
    if (currentX < minX) {
      mobileX.set(minX);
      return;
    }
    if (currentX > 0) {
      mobileX.set(0);
    }
  }, [mobileDragLimit, mobileX]);

  const updateMobileIndex = (x: number) => {
    if (!mobileCardWidth) return;
    const nextIndex = Math.max(
      0,
      Math.min(items.length - 1, Math.round(Math.abs(x) / mobileCardWidth)),
    );
    setMobileIndex(nextIndex);
  };

  const items = t.showcase.items.map((item, i) => ({
    ...item,
    src: images[i],
  }));

  return (
    <section
      ref={containerRef}
      className="relative py-20 md:py-32 overflow-hidden"
      aria-label={t.showcase.title}
    >
      <div className="px-5 md:px-16 lg:px-24 mb-10 md:mb-16">
        <div className="max-w-[1500px] mx-auto flex items-baseline justify-between">
          <div>
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground block">
              {t.showcase.label}
            </span>
            <span className="font-serif italic text-lg md:text-2xl mt-1 block">
              {t.showcase.title}
            </span>
          </div>
          <span className="text-[9px] md:text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-mono hidden md:block">
            {String(items.length).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="md:hidden px-5">
        <div
          ref={mobileViewportRef}
          className="relative overflow-hidden"
          style={{ touchAction: "pan-y pinch-zoom" }}
        >
          <motion.div
            style={{ x: mobileX }}
            drag="x"
            dragConstraints={{ left: -mobileDragLimit, right: 0 }}
            dragElastic={0.08}
            dragMomentum
            data-mobile-track
            className="flex gap-4 will-change-transform cursor-grab active:cursor-grabbing"
            onDrag={() => updateMobileIndex(mobileX.get())}
            onDragEnd={(_, info) => {
              updateMobileIndex(mobileX.get() + info.velocity.x * 0.16);
            }}
          >
            {items.map((item, i) => (
              <motion.figure
                key={i}
                className="relative shrink-0 group"
                data-mobile-card
                data-cursor-hover
                animate={{
                  scale: mobileIndex === i ? 1 : 0.965,
                  opacity: mobileIndex === i ? 1 : 0.74,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className="relative overflow-hidden"
                  style={{
                    width: "clamp(248px, 78vw, 380px)",
                    height: "clamp(360px, 112vw, 560px)",
                  }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="78vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background/28 via-transparent to-transparent opacity-45" />
                  <span className="absolute top-3 left-3 text-[9px] tracking-[0.3em] uppercase font-mono text-foreground/80">
                    {item.number}
                  </span>
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="font-serif italic text-base truncate">
                    {item.alt}
                  </span>
                  <span className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-mono shrink-0">
                    {item.label}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>

          <div className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-linear-to-r from-background/70 via-background/18 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-linear-to-l from-background/70 via-background/18 to-transparent" />
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {items.map((item, i) => (
              <span
                key={item.number}
                className={`block h-px transition-all duration-500 ${
                  mobileIndex === i ? "w-8 bg-accent" : "w-3 bg-border"
                }`}
              />
            ))}
          </div>
          <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-mono">
            {String(mobileIndex + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div
        ref={desktopTrackRef}
        className="hidden md:flex gap-10 px-16 lg:px-24 will-change-transform overflow-visible"
        style={{ width: "max-content", minWidth: "100%" }}
      >
        {items.map((item, i) => (
          <figure key={i} className="relative shrink-0 group" data-cursor-hover>
            <div
              className="relative overflow-hidden"
              style={{
                width: "clamp(240px, 72vw, 560px)",
                height: "clamp(320px, 96vw, 720px)",
              }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 72vw, 560px"
                className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent opacity-60" />
              <span className="absolute top-3 left-3 md:top-4 md:left-4 text-[9px] md:text-[10px] tracking-[0.3em] uppercase font-mono text-foreground/80">
                {item.number}
              </span>
            </div>
            <figcaption className="mt-3 md:mt-4 flex items-baseline justify-between gap-3">
              <span className="font-serif italic text-sm md:text-xl truncate">
                {item.alt}
              </span>
              <span className="text-[9px] md:text-[10px] tracking-[0.25em] md:tracking-[0.3em] uppercase text-muted-foreground font-mono shrink-0">
                {item.label}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
