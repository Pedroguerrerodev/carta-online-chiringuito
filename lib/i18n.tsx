"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react"
import type { Locale } from "./menu-data"

type UIDictionary = {
  // Chrome
  nav: {
    menu: string
    menuHover: string
    about: string
    openNow: string
    closed: string
    hours: string
    location: string
    openMenu: string
    closeMenu: string
    follow: string
    language: string
  }
  // Hero
  hero: {
    label: string
    line1: string
    line2: string
    line3: string
    line4: string
    subtitle: string
    season: string
    seasonValue: string
    scroll: string
  }
  // Marquee
  marquee: string[]
  // Showcase
  showcase: {
    label: string
    title: string
    items: Array<{ alt: string; label: string; number: string }>
  }
  // Menu / carta
  carta: {
    section: string
    season: string
    h1: string
    h1Accent: string
    h1Second: string
    h1SecondAccent: string
    intro: string
    index: string
    chapter: string
    signature: string
    signatureLabel: string
    allergens: string
    allergensLabel: string
    bread: string
    breadLabel: string
  }
  // About
  about: {
    section: string
    since: string
    ourHouse: string
    paragraph: string
    paragraphAccent1: string
    paragraphAccent2: string
    philosophy: string
    quote: string
    quoteAccent: string
    quoteAuthor: string
    howWeCook: string
    values: Array<{ num: string; title: string; detail: string }>
    journey: string
    timeline: Array<{ year: string; event: string; place: string }>
    bigText: string
  }
  // Footer
  footer: {
    endOfMenu: string
    where: string
    schedule: string
    lunch: string
    dinner: string
    closedDay: string
    followUs: string
    contact: string
    rights: string
    design: string
  }
}

const dictionary: Record<Locale, UIDictionary> = {
  es: {
    nav: {
      menu: "Carta",
      menuHover: "La carta",
      about: "Historia",
      openNow: "Abierto ahora",
      closed: "Cerrado",
      hours: "12:30 — 00:30",
      location: "Paseo Marítimo · Malagueta",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      follow: "Síguenos",
      language: "Idioma",
    },
    hero: {
      label: "Chiringuito · Est. 1987",
      line1: "Donde el",
      line2: "Mediterráneo",
      line3: "se sienta",
      line4: "a tu mesa.",
      subtitle:
        "Pescado del día, espetos al fuego de leña y la mejor puesta de sol de la Costa del Sol. Cocina de siempre, a orillas del mar.",
      season: "Temporada",
      seasonValue: "Primavera · 2026",
      scroll: "Desliza",
    },
    marquee: [
      "Espetos al fuego",
      "Pescado de lonja",
      "Gamba de Motril",
      "Aceite Hojiblanca",
      "Arroces a la leña",
      "Atardecer en el mar",
    ],
    showcase: {
      label: "Galería",
      title: "Un paseo por la casa",
      items: [
        { alt: "Espeto de sardinas al fuego", label: "Espetos", number: "I" },
        { alt: "Mariscos del día", label: "Lonja", number: "II" },
        { alt: "Terraza al atardecer", label: "La casa", number: "III" },
        { alt: "Arroz marinero", label: "Arroces", number: "IV" },
        { alt: "Pescado del día", label: "Del día", number: "V" },
        { alt: "Gin tonic Mar de Luz", label: "Bodega", number: "VI" },
      ],
    },
    carta: {
      section: "[ 01 ] — La Carta",
      season: "Temporada 2026",
      h1: "Cocina",
      h1Accent: "de siempre",
      h1Second: "a orillas",
      h1SecondAccent: "del mar",
      intro:
        "Todos los pescados proceden de la lonja de Caleta de Vélez y del puerto de Málaga. La carta cambia según el mar y la temporada. Precios en euros, IVA incluido.",
      index: "Índice",
      chapter: "Capítulo",
      signature: "★ Casa",
      signatureLabel: "Especialidades de la casa",
      allergens: "Alérgenos",
      allergensLabel: "Consulta a nuestro personal",
      bread: "Pan y aceite",
      breadLabel: "2 € por comensal · Hojiblanca ecológica",
    },
    about: {
      section: "[ 02 ] — Historia",
      since: "Desde 1987",
      ourHouse: "Nuestra casa",
      paragraph:
        "Comenzó como una {a1} en la arena, un fuego y tres cañas clavadas al suelo. Hoy seguimos igual: el mar frente a la puerta, la leña de olivo crepitando, y el pescado llegando {a2} del puerto viejo.",
      paragraphAccent1: "moraga",
      paragraphAccent2: "cada mañana",
      philosophy: "‹ Filosofía",
      quote:
        "“El mejor cocinero del mundo es {acc}, y el mejor ingrediente es el mar que tienes delante.”",
      quoteAccent: "el hambre",
      quoteAuthor: "— Miguel Ruiz, chef · segunda generación",
      howWeCook: "Cómo cocinamos",
      values: [
        {
          num: "01",
          title: "Del mar, al plato",
          detail: "Lonja de Caleta · Puerto de Málaga",
        },
        {
          num: "02",
          title: "Leña de olivo",
          detail: "Espetos sobre brasa viva",
        },
        {
          num: "03",
          title: "Producto de temporada",
          detail: "La carta cambia con el mar",
        },
        {
          num: "04",
          title: "Aceite Hojiblanca",
          detail: "DOP Sierra de Cazorla · Ecológico",
        },
      ],
      journey: "El viaje",
      timeline: [
        {
          year: "1987",
          event: "Nace el chiringuito",
          place: "Una moraga de arena y fuego",
        },
        {
          year: "1995",
          event: "Primer espeto del paseo",
          place: "La tradición toma forma",
        },
        {
          year: "2012",
          event: "Segunda generación",
          place: "Rocío y Miguel al frente",
        },
        {
          year: "2019",
          event: "Premio Sol Repsol",
          place: "A la cocina del mar",
        },
        {
          year: "2024",
          event: "Abrimos la bodega",
          place: "Vinos de la Sierra y Jerez",
        },
      ],
      bigText: "mar · fuego · tierra",
    },
    footer: {
      endOfMenu: "Fin de carta",
      where: "Dónde",
      schedule: "Horario",
      lunch: "Comida · 12:30—16:30",
      dinner: "Cena · 20:00—00:30",
      closedDay: "Cerrado los martes",
      followUs: "Síguenos",
      contact: "Contacto",
      rights: "Mar de Luz · Málaga",
      design: "Diseño digital",
    },
  },
  en: {
    nav: {
      menu: "Menu",
      menuHover: "The menu",
      about: "Our story",
      openNow: "Open now",
      closed: "Closed",
      hours: "12:30 — 00:30",
      location: "Seafront · Malagueta",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      follow: "Follow us",
      language: "Language",
    },
    hero: {
      label: "Beach restaurant · Est. 1987",
      line1: "Where the",
      line2: "Mediterranean",
      line3: "sits at",
      line4: "your table.",
      subtitle:
        "Fresh catch of the day, espetos over olive-wood fire and the best sunset on the Costa del Sol. Timeless cooking, by the sea.",
      season: "Season",
      seasonValue: "Spring · 2026",
      scroll: "Scroll",
    },
    marquee: [
      "Flame-grilled espetos",
      "Market fish",
      "Motril red prawn",
      "Hojiblanca olive oil",
      "Rice over fire",
      "Sunset by the sea",
    ],
    showcase: {
      label: "Gallery",
      title: "A walk through the house",
      items: [
        { alt: "Sardines skewered over fire", label: "Espetos", number: "I" },
        { alt: "Daily shellfish", label: "Market", number: "II" },
        { alt: "Terrace at sunset", label: "The house", number: "III" },
        { alt: "Seafood rice", label: "Rice", number: "IV" },
        { alt: "Catch of the day", label: "Of the day", number: "V" },
        { alt: "Mar de Luz gin & tonic", label: "Drinks", number: "VI" },
      ],
    },
    carta: {
      section: "[ 01 ] — The Menu",
      season: "Season 2026",
      h1: "Timeless cooking",
      h1Accent: "of the sea",
      h1Second: "on the",
      h1SecondAccent: "shoreline",
      intro:
        "All our fish comes from the Caleta de Vélez market and the Málaga harbour. The menu changes with the sea and the seasons. Prices in euros, VAT included.",
      index: "Index",
      chapter: "Chapter",
      signature: "★ House",
      signatureLabel: "House specialities",
      allergens: "Allergens",
      allergensLabel: "Please ask our staff",
      bread: "Bread & oil",
      breadLabel: "€2 per guest · Organic Hojiblanca",
    },
    about: {
      section: "[ 02 ] — Our story",
      since: "Since 1987",
      ourHouse: "Our house",
      paragraph:
        "It began as a {a1} on the sand, a fire and three canes stuck in the ground. Today we carry on the same way: the sea in front of the door, the olive wood crackling, and the fish arriving {a2} from the old harbour.",
      paragraphAccent1: "moraga",
      paragraphAccent2: "every morning",
      philosophy: "‹ Philosophy",
      quote:
        "“The best cook in the world is {acc}, and the best ingredient is the sea in front of you.”",
      quoteAccent: "hunger",
      quoteAuthor: "— Miguel Ruiz, chef · second generation",
      howWeCook: "How we cook",
      values: [
        {
          num: "01",
          title: "From sea to plate",
          detail: "Caleta market · Málaga harbour",
        },
        {
          num: "02",
          title: "Olive wood",
          detail: "Espetos over live embers",
        },
        {
          num: "03",
          title: "Seasonal produce",
          detail: "The menu follows the sea",
        },
        {
          num: "04",
          title: "Hojiblanca olive oil",
          detail: "PDO Sierra de Cazorla · Organic",
        },
      ],
      journey: "The journey",
      timeline: [
        {
          year: "1987",
          event: "The chiringuito is born",
          place: "A moraga of sand and fire",
        },
        {
          year: "1995",
          event: "First espeto on the promenade",
          place: "Tradition takes shape",
        },
        {
          year: "2012",
          event: "Second generation",
          place: "Rocío & Miguel take over",
        },
        {
          year: "2019",
          event: "Sol Repsol award",
          place: "For cooking of the sea",
        },
        {
          year: "2024",
          event: "The wine cellar opens",
          place: "Wines from Málaga & Jerez",
        },
      ],
      bigText: "sea · fire · land",
    },
    footer: {
      endOfMenu: "End of menu",
      where: "Where",
      schedule: "Hours",
      lunch: "Lunch · 12:30—16:30",
      dinner: "Dinner · 20:00—00:30",
      closedDay: "Closed on Tuesdays",
      followUs: "Follow us",
      contact: "Contact",
      rights: "Mar de Luz · Málaga",
      design: "Digital design",
    },
  },
}

type LanguageContextValue = {
  locale: Locale
  setLocale: (l: Locale) => void
  t: UIDictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = "mardeluz-locale"
const DEFAULT_LOCALE: Locale = "es"

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE)
  const [hydrated, setHydrated] = useState(false)

  // On mount, detect preferred locale
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Locale | null
      if (stored === "es" || stored === "en") {
        setLocaleState(stored)
      } else if (typeof navigator !== "undefined") {
        const browserLang = navigator.language.toLowerCase()
        // Spanish speakers -> es, everyone else -> en (tourist-friendly default)
        if (browserLang.startsWith("es")) {
          setLocaleState("es")
        } else {
          setLocaleState("en")
        }
      }
    } catch {
      // ignore (SSR / disabled storage)
    }
    setHydrated(true)
  }, [])

  // Sync <html lang> for a11y/SEO
  useEffect(() => {
    if (hydrated && typeof document !== "undefined") {
      document.documentElement.lang = locale
    }
  }, [locale, hydrated])

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      // ignore
    }
  }, [])

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: dictionary[locale],
    }),
    [locale, setLocale]
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    // Safe fallback (shouldn't happen when provider wraps root)
    return {
      locale: DEFAULT_LOCALE,
      setLocale: () => {},
      t: dictionary[DEFAULT_LOCALE],
    }
  }
  return ctx
}

// Interpolate {placeholders} in translation strings with JSX values
export function interpolate(
  template: string,
  values: Record<string, React.ReactNode>
): React.ReactNode[] {
  const parts = template.split(/(\{[^}]+\})/g)
  return parts.map((part, i) => {
    const match = part.match(/^\{([^}]+)\}$/)
    if (match && values[match[1]] !== undefined) {
      return <span key={i}>{values[match[1]]}</span>
    }
    return <span key={i}>{part}</span>
  })
}
