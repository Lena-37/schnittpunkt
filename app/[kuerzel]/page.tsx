import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Buchung } from "./buchung";

// Öffentliche Buchungsseite einer Salon-Inhaberin: /<kürzel>. Kundinnen brauchen kein Konto.
// Der Proxy läuft hier nicht (er gilt nur für /app und /anmelden), es entstehen keine Cookies.
export const metadata: Metadata = {
  title: "Termin buchen · Schnittpunkt",
  robots: { index: false, follow: false },
};

async function Inhalt({ params }: { params: Promise<{ kuerzel: string }> }) {
  const { kuerzel } = await params;
  return <Buchung kuerzel={kuerzel} />;
}

export default function BuchungsSeite({ params }: PageProps<"/[kuerzel]">) {
  return (
    <main className="bg-bg py-[clamp(3rem,8vw,6rem)]">
      <div className="mx-auto w-full max-w-[680px] px-6 sm:px-8">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center text-base font-semibold text-ink underline underline-offset-4 hover:text-violet"
        >
          ← Zur Startseite
        </Link>
        <Suspense fallback={<p role="status" className="mt-6">Einen Moment …</p>}>
          <Inhalt params={params} />
        </Suspense>
      </div>
    </main>
  );
}
