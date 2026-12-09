// Gemeinsamer Rahmen für Impressum und Datenschutz: schlicht, einfarbiger Grund, gut lesbar.
import Link from "next/link";
import type { ReactNode } from "react";

export function Rechtsseite({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <main className="bg-bg py-[clamp(3rem,8vw,6rem)]">
      <div className="mx-auto w-full max-w-[680px] px-6 sm:px-8">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center text-base font-semibold text-ink underline underline-offset-4 hover:text-violet"
        >
          ← Zur Startseite
        </Link>
        <h1 className="font-display mt-6 text-[2rem] leading-tight font-bold text-ink">{titel}</h1>
        <div className="mt-6 space-y-4 text-base text-ink [&_h2]:font-display [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_li]:ml-5 [&_li]:list-disc [&_a]:underline [&_a]:underline-offset-4 [&_p]:max-w-[62ch] [&_li]:max-w-[62ch]">
          {children}
        </div>
      </div>
    </main>
  );
}
