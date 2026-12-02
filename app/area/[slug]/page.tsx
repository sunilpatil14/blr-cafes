import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Results } from "@/components/results";
import { SavedLink } from "@/components/saved-link";
import { StatusState } from "@/components/status-state";
import { areaHref, placeBySlug, placeLabel } from "@/data/places";
import { nearbyAreas } from "@/lib/area";
import { BRAND } from "@/lib/brand";
import { findCafes, type Cafe } from "@/lib/cafes";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const place = placeBySlug(slug);
  if (!place) return {};

  const label = placeLabel(place);
  const description = `Find cafes in ${label}: opening hours, WiFi, outdoor seating, details and directions.`;

  return {
    title: `Cafes in ${label}`,
    description,
    openGraph: { title: `Cafes in ${label} | ${BRAND}`, description },
  };
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const place = placeBySlug(slug);
  if (!place) notFound();

  const label = placeLabel(place);
  let cafes: Cafe[] = [];
  let failed = false;
  try {
    cafes = await findCafes(place.lat, place.lng);
  } catch {
    failed = true;
  }

  const wifi = cafes.filter((c) => c.wifi).length;
  const outdoor = cafes.filter((c) => c.outdoorSeating).length;
  const parts = [
    wifi ? `${wifi} with WiFi listed` : "",
    outdoor ? `${outdoor} with outdoor seating` : "",
  ].filter(Boolean);
  const others = nearbyAreas(place, 6);

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back to search
        </Link>
        <SavedLink />
      </div>

      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Cafes in
      </p>
      <h1 className="font-display mt-2 text-4xl sm:text-6xl">{label}</h1>

      {cafes.length > 0 && (
        <p className="mt-3 max-w-2xl text-muted-foreground">
          The nearest {cafes.length} cafes to {place.name}
          {parts.length ? ` (${parts.join(", ")})` : ""}.
        </p>
      )}

      {failed && <StatusState kind="busy" place={label} />}
      {!failed && cafes.length === 0 && <StatusState kind="empty" place={label} />}

      {cafes.length > 0 && <Results key={slug} cafes={cafes} />}

      {others.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-3xl">Nearby neighbourhoods</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {others.map((o) => (
              <Link
                key={o.name}
                href={areaHref(o)}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm transition hover:border-sky-deep hover:bg-sky/40"
              >
                {o.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <p className="mt-16 text-xs text-muted-foreground">
        Cafe data © OpenStreetMap contributors
      </p>
    </main>
  );
}