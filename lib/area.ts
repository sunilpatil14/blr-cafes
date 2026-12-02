import { PLACES, type Place } from "@/data/places";

const AREAS = PLACES.filter((p) => p.name !== "Bengaluru");

function km(lat1: number, lng1: number, lat2: number, lng2: number) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lng2 - lng1) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}

// "Near Indiranagar" for cafes with no street address saved
export function nearArea(c: { lat: number; lng: number }): string {
  let best: { name: string; d: number } | null = null;
  for (const a of AREAS) {
    const d = km(c.lat, c.lng, a.lat, a.lng);
    if (!best || d < best.d) best = { name: a.name, d };
  }
  if (!best) return "";
  if (best.d <= 2.5) return `Near ${best.name}`;
  if (best.d <= 30) return "Bengaluru";
  return ""; // too far from any listed area: don't guess
}

export function nearbyAreas(from: Place, n = 6): Place[] {
  return AREAS.filter((a) => a.name !== from.name)
    .map((a) => ({ a, d: km(from.lat, from.lng, a.lat, a.lng) }))
    .sort((x, y) => x.d - y.d)
    .slice(0, n)
    .map((x) => x.a);
}