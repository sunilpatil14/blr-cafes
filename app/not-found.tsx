import Link from "next/link";
import { Coffee } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-sky/50">
        <Coffee className="size-7 text-accent" />
      </div>
      <p className="mt-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Error 404
      </p>
      <h1 className="font-display mt-3 text-5xl sm:text-6xl">This table is empty</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        We couldn't find that page. The cafe may have moved, or the link may be
        mistyped.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-primary px-7 py-3 text-sm text-primary-foreground transition hover:opacity-90"
      >
        Back to search
      </Link>
    </main>
  );
}