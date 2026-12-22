import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { EventDetails } from "./types";

function loadEvents(): EventDetails[] {
  const directory = path.join(process.cwd(), "content/upcoming-events");

  return readdirSync(directory)
    .filter((filename) => filename.endsWith(".json"))
    .map((filename) => {
      const content = readFileSync(path.join(directory, filename), "utf8");
      const event = JSON.parse(content) as Omit<EventDetails, "id" | "slug">;
      const slug = filename.replace(/\.json$/, "");

      return {
        ...event,
        id: slug,
        slug,
      };
    });
}

export const events = loadEvents();

export function getEventBySlug(slug: string): EventDetails | undefined {
  return events.find((event) => event.slug === slug);
}
