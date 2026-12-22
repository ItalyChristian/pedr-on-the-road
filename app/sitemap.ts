import { events } from "@/src/features/event/data-events";
import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${siteUrl}/images/banner.webp`,
        `${siteUrl}/images/camp1.webp`,
        `${siteUrl}/images/camp2.webp`,
        `${siteUrl}/images/camp3.webp`,
        `${siteUrl}/images/pedron.webp`,
        `${siteUrl}/images/pedron-logo.webp`,
      ],
    },
    ...events.map((event) => ({
      url: `${siteUrl}/evento/${event.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
