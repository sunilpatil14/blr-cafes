import type { MetadataRoute } from "next";
import snapshot from "@/data/cafes-bengaluru.json";
import { PLACES, placeLabel } from "@/data/places";
import { getFeatured } from "@/lib/featured";

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
  // "&" must be written as "&amp;" inside XML
const xml = (s: string) => s.replace(/&/g, "&amp;");

type Row = { id: string; name: string; address?: string; openingHours?: string };

export default function sitemap(): MetadataRoute.Sitemap {
  const areas = PLACES.filter((p) => p.name !== "Bengaluru").map((p) => ({
    url: xml(`${base}/cafes?lat=${p.lat}&lng=${p.lng}&name=${encodeURIComponent(placeLabel(p))}`),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const cafes = (snapshot as unknown as Row[])
    .filter((c) => c.address || c.openingHours || getFeatured(c.id, c.name))
    .map((c) => ({
      url: `${base}/cafes/${c.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));

  return [{ url: base, priority: 1 }, ...areas, ...cafes];
}