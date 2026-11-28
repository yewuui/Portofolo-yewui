import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="twilight-stage flex min-h-[calc(100svh-140px)] items-center">
      <div className="mx-auto max-w-[1360px] px-5 py-16 md:px-10">
        <p className="font-mono text-[13px] text-accent tabular">ERROR 404</p>
        <h1 className="mt-2 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-ink">
          ROUTE NOT FOUND.
        </h1>
        <p className="mt-4 max-w-[44ch] text-[16px] text-muted">
          Return home or press ⌘K to jump straight to any YEWUUE build.
        </p>
        <Link href="/" className="btn-sharp btn-sharp-primary mt-7">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Back to YEWUUE</span>
        </Link>
      </div>
    </section>
  );
}
