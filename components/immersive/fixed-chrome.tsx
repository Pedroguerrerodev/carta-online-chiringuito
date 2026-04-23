"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { menuData } from "@/lib/menu-data";

export function FixedChrome() {
  const { t, locale, setLocale } = useLanguage();
  const [time, setTime] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Time + open state
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Europe/Madrid",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      };
      setTime(new Intl.DateTimeFormat("es-ES", options).format(now));

      const malagaNow = new Date(
        now.toLocaleString("en-US", { timeZone: "Europe/Madrid" }),
      );
      const h = malagaNow.getHours();
      const m = malagaNow.getMinutes();
      const day = malagaNow.getDay(); // 0 sun ... 6 sat
      const isTuesday = day === 2;
      const minutes = h * 60 + m;
      const open = 12 * 60 + 30; // 12:30
      const closeFirst = 24 * 60; // 24:00
      const closeSecond = 30; // 00:30 next day
      const isOpenNow =
        !isTuesday &&
        ((minutes >= open && minutes < closeFirst) || minutes < closeSecond);
      setIsOpen(isOpenNow);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);

    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Body scroll lock when mobile menu open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // ESC closes menu
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const handleDropdownEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  };

  const handleDropdownLeave = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 180);
  };

  const goToCategory = (catId: string) => {
    setMenuOpen(false);
    setDropdownOpen(false);
    requestAnimationFrame(() => {
      const el = document.getElementById(`cat-${catId}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const mobileChromeClass =
    scrollProgress > 2 || menuOpen
      ? "bg-background/84 border-border/40 shadow-lg shadow-black/20"
      : "bg-background/36 border-border/18 shadow-sm shadow-black/8";

  return (
    <>
      {/* ─── TOP-LEFT · Brand lockup ──────────────────── */}
      <div
        className={`fixed top-4 left-4 z-50 flex items-center gap-2.5 pointer-events-auto rounded-full px-3 py-2 border backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 md:hidden ${mobileChromeClass}`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="text-accent"
          aria-hidden="true"
        >
          <path
            d="M2 14c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M2 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />
          <circle cx="18" cy="6" r="2.5" fill="currentColor" opacity="0.9" />
        </svg>
        <div className="leading-none">
          <div className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground">
            Chiringuito
          </div>
          <div className="text-[13px] font-serif italic -mt-0.5">
            Mar de Luz
          </div>
        </div>
      </div>

      <div className="fixed top-8 left-8 z-50 hidden md:flex items-center gap-3 pointer-events-auto">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="text-accent md:w-[22px] md:h-[22px]"
          aria-hidden="true"
        >
          <path
            d="M2 14c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M2 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />
          <circle cx="18" cy="6" r="2.5" fill="currentColor" opacity="0.9" />
        </svg>
        <div className="leading-none">
          <div className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground">
            Chiringuito
          </div>
          <div className="text-sm font-serif italic -mt-0.5">Mar de Luz</div>
        </div>
      </div>

      {/* ─── DESKTOP NAV · top-right ─────────────────── */}
      <nav
        aria-label="Principal"
        className="fixed top-8 right-8 z-50 pointer-events-auto hidden md:block"
      >
        <ul className="flex items-center gap-7 text-[11px] tracking-[0.2em] uppercase font-medium">
          {/* Menu with dropdown */}
          <li
            onMouseEnter={handleDropdownEnter}
            onMouseLeave={handleDropdownLeave}
            className="relative"
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              aria-controls="menu-dropdown"
              className="link inline-flex items-center gap-2"
            >
              <span>{t.nav.menu}</span>
              <span
                className={`inline-block transition-transform duration-500 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              >
                <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                  <path
                    d="M1 1l3 3 3-3"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            {/* Dropdown panel */}
            <div
              id="menu-dropdown"
              className={`absolute top-full right-0 mt-6 w-[28rem] pointer-events-auto origin-top-right transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                dropdownOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="bg-background/95 backdrop-blur-xl border border-border/60 shadow-2xl shadow-black/40">
                <div className="px-6 py-4 border-b border-border/50 flex items-baseline justify-between">
                  <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-mono">
                    {t.nav.menuHover}
                  </span>
                  <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-mono">
                    {menuData.length}{" "}
                    {locale === "es" ? "capítulos" : "chapters"}
                  </span>
                </div>
                <ul className="py-2">
                  {menuData.map((cat) => (
                    <li key={cat.id}>
                      <button
                        type="button"
                        onClick={() => goToCategory(cat.id)}
                        className="group w-full text-left px-6 py-3 flex items-baseline gap-5 hover:bg-foreground/[0.03] transition-colors duration-300"
                      >
                        <span className="text-[10px] text-muted-foreground group-hover:text-accent font-mono tracking-widest w-4 transition-colors">
                          {cat.number}
                        </span>
                        <span className="font-serif italic text-xl leading-none tracking-tight group-hover:translate-x-1.5 transition-transform duration-500">
                          {cat.title[locale]}
                        </span>
                        <span className="ml-auto text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-mono shrink-0">
                          {cat.dishes.length}{" "}
                          {locale === "es"
                            ? cat.dishes.length === 1
                              ? "plato"
                              : "platos"
                            : cat.dishes.length === 1
                              ? "item"
                              : "items"}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>

          <li>
            <a href="#historia" className="link">
              {t.nav.about}
            </a>
          </li>

          {/* Language switcher */}
          <li className="flex items-center gap-1 pl-6 border-l border-border/50 text-[10px]">
            <button
              type="button"
              onClick={() => setLocale("es")}
              aria-label="Español"
              aria-pressed={locale === "es"}
              className={`px-1.5 py-0.5 transition-colors ${
                locale === "es"
                  ? "text-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              ES
            </button>
            <span className="text-muted-foreground/50">/</span>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-label="English"
              aria-pressed={locale === "en"}
              className={`px-1.5 py-0.5 transition-colors ${
                locale === "en"
                  ? "text-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              EN
            </button>
          </li>
        </ul>
      </nav>

      {/* ─── MOBILE · open menu button ────────────────── */}
      <button
        type="button"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        className={`fixed top-4 right-4 z-[60] md:hidden w-10 h-10 flex flex-col items-center justify-center gap-[5px] pointer-events-auto rounded-full border backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${mobileChromeClass}`}
      >
        <span
          className={`block h-px bg-foreground transition-all duration-400 ${
            menuOpen ? "w-5 translate-y-[3px] rotate-45" : "w-5"
          }`}
        />
        <span
          className={`block h-px bg-foreground transition-all duration-400 ${
            menuOpen ? "w-5 -translate-y-[3px] -rotate-45" : "w-4"
          }`}
        />
      </button>

      {/* ─── MOBILE · fullscreen menu ────────────────── */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.openMenu}
        className={`fixed inset-0 z-[55] md:hidden bg-background transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="h-full w-full flex flex-col px-6 pt-20 pb-24 overflow-y-auto">
          <div className="flex-1 flex flex-col">
            {/* Title */}
            <div
              className={`mb-6 flex items-baseline justify-between transition-all duration-700 ${
                menuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-4"
              }`}
              style={{ transitionDelay: menuOpen ? "150ms" : "0ms" }}
            >
              <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-mono">
                {t.nav.menu}
              </span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-mono">
                {menuData.length} /{" "}
                {menuData.reduce((acc, c) => acc + c.dishes.length, 0)}
              </span>
            </div>

            {/* Categories list */}
            <ul className="flex flex-col -mx-6 mb-8">
              {menuData.map((cat, i) => (
                <li
                  key={cat.id}
                  className={`border-t border-border/30 transition-all duration-700 ${
                    menuOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-5"
                  }`}
                  style={{
                    transitionDelay: menuOpen ? `${200 + i * 45}ms` : "0ms",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => goToCategory(cat.id)}
                    className="w-full text-left px-6 py-4 flex items-baseline gap-4 active:bg-foreground/[0.04] transition-colors"
                  >
                    <span className="text-[10px] font-mono tracking-widest text-muted-foreground w-5">
                      {cat.number}
                    </span>
                    <span className="font-serif italic text-[28px] leading-none">
                      {cat.title[locale]}
                    </span>
                    <span className="ml-auto text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-mono">
                      {cat.dishes.length}
                    </span>
                  </button>
                </li>
              ))}
              <li
                className={`border-t border-border/30 transition-all duration-700 ${
                  menuOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
                style={{
                  transitionDelay: menuOpen
                    ? `${200 + menuData.length * 45}ms`
                    : "0ms",
                }}
              >
                <a
                  href="#historia"
                  onClick={() => setMenuOpen(false)}
                  className="w-full px-6 py-4 flex items-baseline gap-4"
                >
                  <span className="text-[10px] font-mono tracking-widest text-muted-foreground w-5">
                    —
                  </span>
                  <span className="font-serif italic text-[28px] leading-none text-muted-foreground">
                    {t.nav.about}
                  </span>
                </a>
              </li>
              <li className="border-t border-b border-border/30" />
            </ul>

            {/* Language */}
            <div
              className={`mb-10 transition-all duration-700 ${
                menuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{
                transitionDelay: menuOpen
                  ? `${300 + menuData.length * 45}ms`
                  : "0ms",
              }}
            >
              <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-mono block mb-3">
                {t.nav.language}
              </span>
              <div className="flex items-center gap-3">
                {[
                  { code: "es" as const, label: "Español" },
                  { code: "en" as const, label: "English" },
                ].map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLocale(lang.code)}
                    aria-pressed={locale === lang.code}
                    className={`flex items-baseline gap-2 px-4 py-2.5 border transition-colors ${
                      locale === lang.code
                        ? "border-accent text-accent"
                        : "border-border/50 text-muted-foreground"
                    }`}
                  >
                    <span className="text-[10px] tracking-[0.25em] uppercase font-mono">
                      {lang.code}
                    </span>
                    <span className="text-[13px] font-serif italic">
                      {lang.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom info */}
          <div
            className={`flex flex-col gap-4 text-[10px] tracking-[0.3em] uppercase font-mono text-muted-foreground border-t border-border/40 pt-6 transition-all duration-700 ${
              menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
            style={{
              transitionDelay: menuOpen
                ? `${400 + menuData.length * 45}ms`
                : "0ms",
            }}
          >
            <div className="flex items-center gap-2">
              <div className="relative w-1.5 h-1.5">
                {isOpen && (
                  <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-75" />
                )}
                <div
                  className={`relative w-1.5 h-1.5 rounded-full ${
                    isOpen ? "bg-accent" : "bg-muted-foreground"
                  }`}
                />
              </div>
              <span className="text-foreground/80">
                {isOpen ? t.nav.openNow : t.nav.closed} · {t.nav.hours}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="truncate">{t.nav.location}</span>
              <span className="shrink-0">Málaga · {time}h</span>
            </div>
            <div className="flex items-center gap-5 pt-3 border-t border-border/30">
              <a href="#" className="link">
                Instagram
              </a>
              <a href="#" className="link">
                TripAdvisor
              </a>
              <a href="#" className="link">
                Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ─── BOTTOM-LEFT · location (desktop) ─────────── */}
      <div className="fixed bottom-8 left-8 z-50 pointer-events-auto hidden md:block">
        <div className="flex flex-col gap-0.5 text-[10px] tracking-[0.2em] uppercase font-mono">
          <span className="text-muted-foreground">{t.nav.location}</span>
          <span className="font-medium tracking-[0.15em]">
            36.72°N &nbsp;—&nbsp; 4.41°O
          </span>
          <span className="text-muted-foreground mt-1">Málaga · {time}h</span>
        </div>
      </div>

      {/* ─── BOTTOM-CENTER · open status (desktop) ───── */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-auto hidden md:flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase">
        <div className="relative w-1.5 h-1.5">
          {isOpen && (
            <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-75" />
          )}
          <div
            className={`relative w-1.5 h-1.5 rounded-full ${
              isOpen ? "bg-accent" : "bg-muted-foreground"
            }`}
          />
        </div>
        <span>
          {isOpen ? t.nav.openNow : t.nav.closed}{" "}
          <span className="text-muted-foreground">· {t.nav.hours}</span>
        </span>
      </div>

      {/* ─── BOTTOM-RIGHT · socials (desktop) ────────── */}
      <div className="fixed bottom-8 right-8 z-50 pointer-events-auto hidden md:block">
        <ul className="flex items-center gap-4 text-[11px] tracking-[0.2em] uppercase font-medium">
          <li>
            <a href="#" className="link" aria-label="Instagram">
              IG
            </a>
          </li>
          <li>
            <a href="#" className="link" aria-label="TripAdvisor">
              TA
            </a>
          </li>
          <li>
            <a href="#" className="link" aria-label="Google Maps">
              GM
            </a>
          </li>
        </ul>
      </div>

      {/* ─── MOBILE · bottom status bar ──────────────── */}
      <div className="fixed bottom-3 left-4 right-4 z-40 md:hidden pointer-events-none">
        <div className="flex items-center justify-between gap-3 backdrop-blur-md bg-background/70 border border-border/50 px-4 py-2.5">
          <div className="flex items-center gap-2 text-[9px] tracking-[0.25em] uppercase font-mono min-w-0">
            <div className="relative w-1.5 h-1.5 shrink-0">
              {isOpen && (
                <div className="absolute inset-0 bg-accent rounded-full animate-ping opacity-75" />
              )}
              <div
                className={`relative w-1.5 h-1.5 rounded-full ${
                  isOpen ? "bg-accent" : "bg-muted-foreground"
                }`}
              />
            </div>
            <span className="truncate">
              {isOpen ? t.nav.openNow : t.nav.closed} · {time}h
            </span>
          </div>
          <span className="text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-mono shrink-0">
            {locale.toUpperCase()} · Málaga
          </span>
        </div>
      </div>

      {/* ─── RIGHT EDGE · scroll progress (desktop) ──── */}
      <div className="fixed top-0 right-0 h-full w-px bg-border/30 z-40 pointer-events-none hidden md:block">
        <div
          className="w-full bg-accent transition-[height] duration-75 ease-out"
          style={{ height: `${scrollProgress}%` }}
        />
      </div>
    </>
  );
}
