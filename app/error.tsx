"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCw } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="font-display text-4xl sm:text-5xl">Something spilled</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        Something went wrong on our side. Try again, and if it keeps happening,
        come back in a few minutes.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground transition hover:opacity-90"
        >
          <RotateCw className="size-4" /> Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-border px-6 py-3 text-sm transition hover:bg-sky/40"
        >
          Back to search
        </Link>
      </div>
    </main>
  );
}