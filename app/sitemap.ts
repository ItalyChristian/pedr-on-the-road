import type { MetadataRoute } from "next";
import { events } from "@/src/features/event/data-events";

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
        `${siteUrl}/images/banner.avif`,
        `${siteUrl}/images/camp1.avif`,
        `${siteUrl}/images/camp2.avif`,
        `${siteUrl}/images/pedron.avif`,
      ],
    },
    ...Object.keys(events).map((slug) => ({
      url: `${siteUrl}/evento/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
