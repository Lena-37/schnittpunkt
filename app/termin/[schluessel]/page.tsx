import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { MeinTermin } from "./mein-termin";

// Persönlicher Link einer Kundin: /termin/<Schlüssel>. Kein Konto nötig, der Schlüssel ist das Geheimnis.
// Deshalb: nicht in Suchmaschinen und kein Referer an andere Seiten (der Schlüssel steht in der Adresse).
export const metadata: Metadata = {
  title: "Dein Termin · Schnittpunkt",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

async function Inhalt({ params }: { params: Promise<{ schluessel: string }> }) {
  const { schluessel } = await params;
  return <MeinTermin schluessel={schluessel} />;
}

export default function TerminSeite({ params }: PageProps<"/termin/[schluessel]">) {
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
