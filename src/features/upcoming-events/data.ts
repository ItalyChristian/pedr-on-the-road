// src/features/upcoming-events/data.ts
import fs from "fs";
import path from "path";

const dir = path.join(process.cwd(), "content/upcoming-events");

export function getUpcomingEvents() {
  const files = fs.readdirSync(dir);
  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), "utf-8");
    return JSON.parse(raw);
  });
}
