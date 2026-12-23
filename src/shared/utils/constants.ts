export const currentYear = new Date().getFullYear();

export const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUD_NAME!;
export const UPLOAD_PRESET = process.env.NEXT_PUBLIC_UPLOAD_PRESET!;
export const APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL!;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";
