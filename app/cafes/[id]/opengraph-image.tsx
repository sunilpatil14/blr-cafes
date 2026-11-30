import { ImageResponse } from "next/og";
import { snapshotCafe } from "@/lib/cafes";
import { ogCard } from "@/lib/og";

export const alt = "Cafe details";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const c = snapshotCafe(id);

  const chips = c
    ? [
        c.wifi ? "WiFi" : null,
        c.outdoorSeating ? "Outdoor seating" : null,
        c.openingHours ? "Hours listed" : null,
      ].filter((x): x is string => x !== null)
    : [];

  return new ImageResponse(
    ogCard({
      title: c?.name ?? "Find your next favourite cafe",
      subtitle: c ? c.address || "Bengaluru" : "Bengaluru cafes",
      chips,
    }),
    { ...size }
  );
}