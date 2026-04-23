import { menuData } from "@/lib/menu-data"

// Structured data for Google / search engines (Schema.org Restaurant)
// Rendered server-side so crawlers pick it up without JS.
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Mar de Luz",
    image: "https://mardeluz.es/mardeluz/hero-mar.jpg",
    url: "https://mardeluz.es",
    telephone: "+34600000000",
    email: "hola@mardeluz.es",
    priceRange: "€€",
    servesCuisine: [
      "Mediterranean",
      "Spanish",
      "Andalusian",
      "Seafood",
    ],
    foundingDate: "1987",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Paseo Marítimo Pablo Ruiz Picasso, 71",
      addressLocality: "Málaga",
      addressRegion: "Andalucía",
      postalCode: "29016",
      addressCountry: "ES",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 36.7213,
      longitude: -4.4103,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "12:30",
        closes: "16:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "20:00",
        closes: "00:30",
      },
    ],
    hasMenu: {
      "@type": "Menu",
      name: "Carta · Mar de Luz",
      hasMenuSection: menuData.map((cat) => ({
        "@type": "MenuSection",
        name: cat.title.es,
        description: cat.subtitle.es,
        hasMenuItem: cat.dishes.map((dish) => ({
          "@type": "MenuItem",
          name: dish.name.es,
          description: dish.description.es,
          offers:
            dish.price === "—"
              ? undefined
              : {
                  "@type": "Offer",
                  price: dish.price,
                  priceCurrency: "EUR",
                },
        })),
      })),
    },
    acceptsReservations: false,
    sameAs: [
      "https://www.instagram.com/mardeluz",
      "https://www.tripadvisor.com/mardeluz",
    ],
  }

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
