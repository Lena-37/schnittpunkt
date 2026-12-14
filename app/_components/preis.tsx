// Abschnitt "Preis" der Landingpage, Variante B ("persönlich"), gewählt am 10.12.2026 (docs/PREIS.md).
// Der Preis steht hier, in app/(konto)/app/abo-bereich.tsx und bei Stripe (STRIPE_PRICE_ID). Alle drei müssen übereinstimmen.
// "Abo starten" führt zur Testkasse: ohne Anmeldung leitet /app auf die Anmeldung um.
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Preis() {
  return (
    <section
      id="preis"
      aria-labelledby="preis-titel"
      className="bg-bg py-[clamp(5rem,12vw,9rem)]"
    >
      <div className="mx-auto w-full max-w-[1120px] px-6 sm:px-8 lg:px-12">
        <h2
          id="preis-titel"
          className="font-display max-w-[22ch] text-[2rem] leading-tight font-bold text-balance text-ink"
        >
          Weniger telefonieren, mehr schneiden.
        </h2>

        <p className="font-display mt-8 text-[2rem] leading-tight font-bold text-ink">
          19 € im Monat
        </p>
        <p className="mt-2 max-w-[62ch] text-base text-muted">
          Endpreis, gemäß § 19 UStG ohne Umsatzsteuer. Keine Provision, jederzeit kündbar.
        </p>

        <ul className="mt-8 max-w-[62ch] space-y-3 text-base text-ink">
          <li className="ml-5 list-disc">Dein Kalender füllt sich, während du arbeitest.</li>
          <li className="ml-5 list-disc">
            Du sparst dir Nachrichten hin und her und verlierst weniger Termine.
          </li>
        </ul>

        <Button asChild className="mt-8">
          <Link href="/app">Abo starten</Link>
        </Button>

        <p className="mt-6 max-w-[62ch] text-base text-muted">
          Noch in Arbeit: ein Übungsprojekt. Die Kasse läuft im Testmodus, bezahlt wird nur mit
          Testkarten, es wird kein echtes Geld abgebucht.
        </p>
      </div>
    </section>
  );
}
