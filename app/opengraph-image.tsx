import { ImageResponse } from "next/og";
import { ogCard } from "@/lib/og";

export const alt = "Find the cafe that feels just right";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    ogCard({
      title: "Find the cafe that feels just right",
      subtitle: "Search Bengaluru cafes: hours, details and directions.",
      chips: ["Free to use", "No sign-up"],
    }),
    { ...size }
  );
}