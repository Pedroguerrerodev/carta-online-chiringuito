"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { menuData, allergenLabels, type Allergen } from "@/lib/menu-data";

export function Menu() {
  const { t, locale } = useLanguage();
  const indexListRef = useRef<HTMLUListElement>(null);
  const dragStateRef = useRef({
    pointerId: -1,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });
  const [activeCategory, setActiveCategory] = useState(menuData[0].id);
  const [activeDish, setActiveDish] = useState<{
    cat: string;
    idx: number;
  } | null>(null);
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 });
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    text: string;
  } | null>(null);

  // Track mouse for floating preview (desktop only)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 768px)");
    if (!mq.matches) return;

    const handleMove = (e: MouseEvent) => {
      setPreviewPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  // Scroll-spy for active category
  useEffect(() => {
    const sections = menuData.map((c) =>
      document.getElementById(`cat-${c.id}`),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace("cat-", "");
            setActiveCategory(id);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const list = indexListRef.current;
    if (!list || window.matchMedia("(min-width: 768px)").matches) return;

    const activeItem = list.querySelector(`a[href="#cat-${activeCategory}"]`);
    if (!(activeItem instanceof HTMLElement)) return;

    const targetLeft =
      activeItem.offsetLeft - (list.clientWidth - activeItem.clientWidth) / 2;

    list.scrollTo({
      left: Math.max(targetLeft, 0),
      behavior: "smooth",
    });
  }, [activeCategory]);

  useEffect(() => {
    const list = indexListRef.current;
    if (!list) return;

    const mobileQuery = window.matchMedia("(max-width: 767px)");
    if (!mobileQuery.matches) return;

    const getClientX = (event: MouseEvent | TouchEvent) =>
      "touches" in event ? (event.touches[0]?.clientX ?? 0) : event.clientX;

    const startDrag = (clientX: number) => {
      dragStateRef.current = {
        pointerId: 1,
        startX: clientX,
        startScrollLeft: list.scrollLeft,
        moved: false,
      };
      list.style.scrollBehavior = "auto";
      list.style.cursor = "grabbing";
    };

    const moveDrag = (clientX: number) => {
      if (dragStateRef.current.pointerId === -1) return;

      const deltaX = clientX - dragStateRef.current.startX;
      if (Math.abs(deltaX) > 6) {
        dragStateRef.current.moved = true;
      }

      list.scrollLeft = dragStateRef.current.startScrollLeft - deltaX;
    };

    const endDrag = () => {
      if (dragStateRef.current.pointerId === -1) return;
      dragStateRef.current.pointerId = -1;
      list.style.scrollBehavior = "smooth";
      list.style.cursor = "grab";
    };

    const handleMouseDown = (event: MouseEvent) => {
      if (event.button !== 0) return;
      startDrag(event.clientX);
    };

    const handleMouseMove = (event: MouseEvent) => {
      moveDrag(event.clientX);
    };

    const handleTouchStart = (event: TouchEvent) => {
      startDrag(getClientX(event));
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (dragStateRef.current.pointerId === -1) return;
      event.preventDefault();
      moveDrag(getClientX(event));
    };

    const handleClickCapture = (event: MouseEvent) => {
      if (!dragStateRef.current.moved) return;
      event.preventDefault();
      event.stopPropagation();
      dragStateRef.current.moved = false;
    };

    list.style.cursor = "grab";
    list.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", endDrag);
    list.addEventListener("touchstart", handleTouchStart, { passive: true });
    list.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", endDrag);
    window.addEventListener("touchcancel", endDrag);
    list.addEventListener("click", handleClickCapture, true);

    return () => {
      list.style.cursor = "";
      list.style.scrollBehavior = "";
      list.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", endDrag);
      list.removeEventListener("touchstart", handleTouchStart);
      list.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", endDrag);
      window.removeEventListener("touchcancel", endDrag);
      list.removeEventListener("click", handleClickCapture, true);
    };
  }, []);

  const handleMobileDishToggle = (catId: string, dishIndex: number) => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(max-width: 767px)").matches) return;

    setActiveDish((current) => {
      if (current?.cat === catId && current.idx === dishIndex) {
        return null;
      }

      return { cat: catId, idx: dishIndex };
    });
  };

  const handleMobileDishPreview = (
    event: React.MouseEvent<HTMLButtonElement>,
    catId: string,
    dishIndex: number,
  ) => {
    event.preventDefault();
    handleMobileDishToggle(catId, dishIndex);
  };

  const currentDish =
    activeDish !== null
      ? menuData.find((c) => c.id === activeDish.cat)?.dishes[activeDish.idx]
      : null;

  const currentImage = currentDish !== null ? currentDish?.image : null;

  // Collect all unique allergens present in current menu for the legend
  const presentAllergens = Array.from(
    new Set(
      menuData.flatMap((c) => c.dishes.flatMap((d) => d.allergens ?? [])),
    ),
  ) as Allergen[];

  return (
    <section
      id="carta"
      className="relative py-24 md:py-48 px-5 md:px-16 lg:px-24 scroll-mt-24 md:scroll-mt-0"
    >
      {/* Section heading */}
      <div className="max-w-[1500px] mx-auto mb-16 md:mb-32">
        <div className="flex items-baseline justify-between mb-4 md:mb-6">
          <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground">
            {t.carta.section}
          </span>
          <span className="text-[9px] md:text-[10px] tracking-[0.35em] uppercase text-muted-foreground hidden md:block">
            {t.carta.season}
          </span>
        </div>
        <h2 className="text-[clamp(2.25rem,11vw,9rem)] leading-[0.95] md:leading-[0.88] tracking-tight font-sans font-light">
          {t.carta.h1}{" "}
          <span className="font-serif italic text-accent">
            {t.carta.h1Accent}
          </span>
          <br />
          {t.carta.h1Second}{" "}
          <span className="font-serif italic">{t.carta.h1SecondAccent}</span>.
        </h2>
        <p className="mt-6 md:mt-12 max-w-xl text-[13px] md:text-base text-muted-foreground leading-relaxed">
          {t.carta.intro}
        </p>
      </div>

      <div className="max-w-[1500px] mx-auto md:grid md:grid-cols-12 md:gap-16">
        {/* ─── Sticky category nav ─── */}
        <aside className="md:col-span-3 md:sticky md:top-28 md:self-start -mx-5 md:mx-0 mb-10 md:mb-0 md:-top-1">
          <div className="sticky top-16 md:static z-30 bg-background/90 backdrop-blur-md md:backdrop-blur-none md:bg-transparent py-3 md:py-0 border-y md:border-0 border-border/30">
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground block mb-3 md:mb-5 px-5 md:px-0">
              {t.carta.index}
            </span>
            <ul
              ref={indexListRef}
              className="touch-scroll-x flex md:flex-col gap-5 md:gap-2 overflow-x-auto md:overflow-visible px-5 md:px-0 pb-1 md:pb-0 scrollbar-none"
            >
              {menuData.map((cat) => (
                <li key={cat.id} className="shrink-0 md:shrink">
                  <a
                    href={`#cat-${cat.id}`}
                    className={`group flex items-baseline gap-2 md:gap-3 text-[15px] md:text-lg tracking-tight whitespace-nowrap transition-colors duration-500 ${
                      activeCategory === cat.id
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`text-[9px] md:text-[10px] font-mono tracking-widest transition-opacity ${
                        activeCategory === cat.id
                          ? "opacity-100 text-accent"
                          : "opacity-40"
                      }`}
                    >
                      {cat.number}
                    </span>
                    <span className="font-serif italic">
                      {cat.title[locale]}
                    </span>
                    {activeCategory === cat.id && (
                      <span className="w-6 h-px bg-accent ml-1 hidden md:block" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* ─── Menu content ─── */}
        <div
          className="md:col-span-9 flex flex-col gap-20 md:gap-40"
          onMouseLeave={() => setActiveDish(null)}
        >
          {menuData.map((cat) => (
            <div
              key={cat.id}
              id={`cat-${cat.id}`}
              className="scroll-mt-28 md:scroll-mt-32"
            >
              {/* Category heading */}
              <div className="mb-8 md:mb-14 flex items-baseline justify-between gap-4 md:gap-6 border-b border-border/40 pb-5 md:pb-6">
                <div className="min-w-0">
                  <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground block mb-1.5 md:mb-2 font-mono">
                    {t.carta.chapter} {cat.number}
                  </span>
                  <h3 className="text-[2.5rem] md:text-7xl font-serif italic leading-none">
                    {cat.title[locale]}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs md:text-base font-serif italic text-muted-foreground block">
                    {cat.subtitle[locale]}
                  </span>
                  <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground mt-1 block font-mono">
                    {String(cat.dishes.length).padStart(2, "0")} /{" "}
                    {locale === "es"
                      ? cat.dishes.length === 1
                        ? "plato"
                        : "platos"
                      : cat.dishes.length === 1
                        ? "item"
                        : "items"}
                  </span>
                </div>
              </div>

              {/* Dishes list */}
              <ul className="flex flex-col">
                {cat.dishes.map((dish, i) => (
                  <li
                    key={dish.id}
                    onMouseEnter={() => setActiveDish({ cat: cat.id, idx: i })}
                    className="group relative border-b border-border/30 py-5 md:py-7 md:cursor-none transition-colors duration-500 hover:bg-foreground/[0.015]"
                    data-cursor-hover
                  >
                    {/* Mobile layout */}
                    <button
                      type="button"
                      onClick={(event) =>
                        handleMobileDishPreview(event, cat.id, i)
                      }
                      aria-pressed={
                        activeDish?.cat === cat.id && activeDish.idx === i
                      }
                      className={`md:hidden block w-full text-left rounded-2xl px-3 py-2 -mx-3 transition-all duration-300 active:scale-[0.985] ${
                        activeDish?.cat === cat.id && activeDish.idx === i
                          ? "bg-foreground/5"
                          : "bg-transparent"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3 mb-1.5">
                        <div className="flex items-baseline gap-2 flex-wrap min-w-0">
                          {dish.signature && (
                            <span className="text-[8px] tracking-[0.25em] uppercase text-accent font-mono shrink-0">
                              {t.carta.signature}
                            </span>
                          )}
                          <h4 className="text-base font-sans font-light tracking-tight leading-snug">
                            {dish.name[locale]}
                          </h4>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-serif italic text-xl text-accent tabular-nums">
                            {dish.price}
                            {dish.price !== "—" && (
                              <span className="text-xs text-muted-foreground ml-0.5">
                                €
                              </span>
                            )}
                          </span>
                          <span
                            className={`flex h-7 w-7 items-center justify-center rounded-full border border-border/50 text-muted-foreground transition-all duration-300 ${
                              activeDish?.cat === cat.id && activeDish.idx === i
                                ? "border-accent text-accent"
                                : ""
                            }`}
                            aria-hidden="true"
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              className="shrink-0"
                            >
                              <rect
                                x="3.5"
                                y="5"
                                width="17"
                                height="14"
                                rx="2"
                                stroke="currentColor"
                                strokeWidth="1.4"
                              />
                              <circle
                                cx="9"
                                cy="10"
                                r="1.6"
                                fill="currentColor"
                              />
                              <path
                                d="M6.5 16l3.2-3.2c.3-.3.8-.3 1.1 0l1.7 1.7c.3.3.8.3 1.1 0l1.6-1.6c.3-.3.8-.3 1.1 0L18 16"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </div>
                      </div>
                      <p className="text-[13px] text-muted-foreground leading-relaxed pr-2">
                        {dish.description[locale]}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2.5">
                        {dish.tags?.map((tag, ti) => (
                          <span
                            key={ti}
                            className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-mono"
                          >
                            {tag[locale]}
                          </span>
                        ))}
                        {dish.allergens && dish.allergens.length > 0 && (
                          <span className="flex items-center gap-1 text-[9px] font-mono text-muted-foreground">
                            {dish.allergens.map((a) => (
                              <span
                                key={a}
                                className="border border-border/60 px-1 py-px text-[8px] tracking-wider"
                                aria-label={allergenLabels[a][locale]}
                              >
                                {a}
                              </span>
                            ))}
                          </span>
                        )}
                      </div>
                    </button>

                    {/* Desktop layout */}
                    <div className="hidden md:grid grid-cols-12 gap-4 items-baseline">
                      <div className="col-span-8">
                        <div className="flex items-baseline gap-3 flex-wrap">
                          {dish.signature && (
                            <span className="text-[9px] tracking-[0.3em] uppercase text-accent font-mono">
                              {t.carta.signature}
                            </span>
                          )}
                          <h4 className="text-2xl lg:text-3xl font-sans font-light tracking-tight transition-transform duration-500 group-hover:translate-x-3">
                            {dish.name[locale]}
                          </h4>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2 max-w-xl leading-relaxed">
                          {dish.description[locale]}
                        </p>
                        {dish.allergens && dish.allergens.length > 0 && (
                          <div className="flex items-center gap-1.5 mt-3">
                            {dish.allergens.map((a) => (
                              <button
                                key={a}
                                type="button"
                                onMouseEnter={(e) => {
                                  const rect = (
                                    e.target as HTMLElement
                                  ).getBoundingClientRect();
                                  setTooltip({
                                    x: rect.left + rect.width / 2,
                                    y: rect.top - 8,
                                    text: allergenLabels[a][locale],
                                  });
                                }}
                                onMouseLeave={() => setTooltip(null)}
                                className="border border-border/60 hover:border-accent hover:text-accent px-1.5 py-0.5 text-[9px] tracking-wider font-mono text-muted-foreground transition-colors"
                                aria-label={allergenLabels[a][locale]}
                              >
                                {a}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="col-span-4 flex items-baseline justify-end gap-6">
                        {dish.tags?.map((tag, ti) => (
                          <span
                            key={ti}
                            className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-mono"
                          >
                            {tag[locale]}
                          </span>
                        ))}
                        <span className="font-serif italic text-3xl text-accent tabular-nums">
                          {dish.price}
                          {dish.price !== "—" && (
                            <span className="text-sm text-muted-foreground ml-0.5">
                              €
                            </span>
                          )}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Floating dish preview (desktop) */}
      <div
        className="fixed pointer-events-none z-40 hidden md:block transition-opacity duration-300"
        style={{
          left: previewPos.x,
          top: previewPos.y,
          transform: "translate(40px, -50%)",
          opacity: activeDish ? 1 : 0,
        }}
        aria-hidden="true"
      >
        <div className="relative w-72 h-72 overflow-hidden bg-card border border-border/60">
          {currentImage && (
            <Image
              src={currentImage}
              alt=""
              fill
              sizes="288px"
              className="object-cover"
            />
          )}
        </div>
      </div>

      {/* Dish preview (mobile tap) */}
      <AnimatePresence>
        {currentDish && currentImage && (
          <motion.div
            key="mobile-dish-preview"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.985 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 bottom-20 z-40 md:hidden"
            aria-hidden={false}
          >
            <div className="rounded-[1.25rem] border border-border/50 bg-background/88 backdrop-blur-xl shadow-2xl shadow-black/25 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentDish.id}
                  initial={{ opacity: 0, scale: 1.035, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.985, filter: "blur(8px)" }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="relative aspect-[4/3] bg-card"
                >
                  <Image
                    src={currentImage}
                    alt={currentDish.name[locale] ?? ""}
                    fill
                    sizes="calc(100vw - 2rem)"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background/55 via-transparent to-transparent" />
                  <button
                    type="button"
                    onClick={() => setActiveDish(null)}
                    className="absolute top-3 right-3 h-9 w-9 rounded-full border border-foreground/15 bg-background/70 text-foreground backdrop-blur-md flex items-center justify-center"
                    aria-label={
                      locale === "es"
                        ? "Cerrar imagen del plato"
                        : "Close dish image"
                    }
                  >
                    <span className="text-xl leading-none rotate-45">+</span>
                  </button>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.24, delay: 0.08 }}
                    className="absolute inset-x-0 bottom-0 p-4"
                  >
                    <div className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-mono mb-1">
                      {locale === "es" ? "Vista del plato" : "Dish preview"}
                    </div>
                    <div className="font-serif italic text-xl text-foreground">
                      {currentDish.name[locale]}
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Allergen tooltip (desktop) */}
      <div
        className="fixed pointer-events-none z-50 hidden md:block transition-opacity duration-200"
        style={{
          left: tooltip?.x ?? 0,
          top: tooltip?.y ?? 0,
          transform: "translate(-50%, -100%)",
          opacity: tooltip ? 1 : 0,
        }}
        aria-hidden="true"
      >
        <div className="bg-foreground text-background text-[10px] tracking-[0.2em] uppercase px-2 py-1 whitespace-nowrap font-mono">
          {tooltip?.text}
        </div>
      </div>

      {/* ─── Bottom info / allergen legend ─── */}
      <div className="max-w-[1500px] mx-auto mt-20 md:mt-32 pt-8 border-t border-border/40 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-[10px] md:text-xs tracking-wider uppercase text-muted-foreground font-mono">
        <div>
          <span className="text-foreground/70 block mb-1.5 md:mb-2">
            {t.carta.signature}
          </span>
          {t.carta.signatureLabel}
        </div>
        <div>
          <span className="text-foreground/70 block mb-1.5 md:mb-2">
            {t.carta.allergens}
          </span>
          {t.carta.allergensLabel}
        </div>
        <div className="md:text-right">
          <span className="text-foreground/70 block mb-1.5 md:mb-2">
            {t.carta.bread}
          </span>
          {t.carta.breadLabel}
        </div>
      </div>

      {/* Allergen code legend */}
      {presentAllergens.length > 0 && (
        <div className="max-w-[1500px] mx-auto mt-10 md:mt-16 pt-6 border-t border-border/30">
          <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground font-mono block mb-4">
            {t.carta.allergens}
          </span>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {presentAllergens.map((a) => (
              <li
                key={a}
                className="flex items-baseline gap-1.5 text-[10px] md:text-[11px] text-muted-foreground"
              >
                <span className="border border-border/60 px-1 py-px text-[8px] tracking-wider font-mono">
                  {a}
                </span>
                <span className="font-serif italic">
                  {allergenLabels[a][locale]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
