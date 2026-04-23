"use client"

import { useLanguage } from "@/lib/i18n"

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="relative px-5 md:px-16 lg:px-24 pt-20 md:pt-32 pb-32 md:pb-16">
      <div className="max-w-[1500px] mx-auto">
        {/* Wave divider */}
        <div className="flex items-center gap-4 md:gap-6 mb-12 md:mb-16">
          <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground font-mono whitespace-nowrap">
            {t.footer.endOfMenu}
          </span>
          <svg
            viewBox="0 0 800 12"
            className="flex-1 text-border"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 6 Q 40 0 80 6 T 160 6 T 240 6 T 320 6 T 400 6 T 480 6 T 560 6 T 640 6 T 720 6 T 800 6"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-8">
          <div className="col-span-2 md:col-span-1">
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground mb-2 md:mb-3 block">
              {t.footer.where}
            </span>
            <p className="text-[15px] md:text-base font-serif italic">
              Paseo Marítimo Pablo Ruiz Picasso, 71
            </p>
            <p className="text-[11px] md:text-sm text-muted-foreground mt-1 font-mono tracking-wide">
              29016 · Malagueta, Málaga
            </p>
          </div>

          <div>
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground mb-2 md:mb-3 block">
              {t.footer.schedule}
            </span>
            <p className="text-[13px] md:text-base">{t.footer.lunch}</p>
            <p className="text-[13px] md:text-base">{t.footer.dinner}</p>
            <p className="text-[11px] md:text-sm text-muted-foreground mt-2 font-mono">
              {t.footer.closedDay}
            </p>
          </div>

          <div>
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground mb-2 md:mb-3 block">
              {t.footer.followUs}
            </span>
            <div className="flex flex-col gap-1.5">
              <a
                href="#"
                className="link text-[13px] md:text-base w-fit"
                data-cursor-hover
              >
                Instagram →
              </a>
              <a
                href="#"
                className="link text-[13px] md:text-base w-fit"
                data-cursor-hover
              >
                TripAdvisor →
              </a>
              <a
                href="#"
                className="link text-[13px] md:text-base w-fit"
                data-cursor-hover
              >
                Google Maps →
              </a>
            </div>
          </div>

          <div className="col-span-2 md:col-span-1">
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-muted-foreground mb-2 md:mb-3 block">
              {t.footer.contact}
            </span>
            <a
              href="tel:+34600000000"
              className="text-[13px] md:text-base font-serif italic block link"
              data-cursor-hover
            >
              +34&nbsp;600&nbsp;00&nbsp;00&nbsp;00
            </a>
            <a
              href="mailto:hola@mardeluz.es"
              className="text-[11px] md:text-sm text-muted-foreground mt-1 font-mono tracking-wide link block break-all"
              data-cursor-hover
            >
              hola@mardeluz.es
            </a>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-16 md:mt-24 pt-6 md:pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4 text-center md:text-left">
          <p className="text-[9px] md:text-[10px] tracking-[0.25em] md:tracking-[0.3em] uppercase text-muted-foreground font-mono">
            © 1987 — {year} · {t.footer.rights}
          </p>
          <p className="text-[9px] md:text-[10px] tracking-[0.25em] md:tracking-[0.3em] uppercase text-muted-foreground font-mono">
            {t.footer.design} ·{" "}
            <a
              href="https://pedroguerrero.dev"
              className="link text-foreground/80"
              data-cursor-hover
            >
              Pedro Guerrero Pinta
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
