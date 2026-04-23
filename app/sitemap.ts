import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://mardeluz.es",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          es: "https://mardeluz.es",
          en: "https://mardeluz.es?lang=en",
        },
      },
    },
  ]
}
