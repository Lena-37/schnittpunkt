"use client";

import { useAction } from "convex/react";
import { ConvexError } from "convex/values";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";

// Der Preis steht nur hier und bei Stripe (STRIPE_PRICE_ID). Beide müssen übereinstimmen.
const PREIS_TEXT = "29 € im Monat";

const FEHLERTEXTE: Record<string, string> = {
  NICHT_EINGERICHTET: "Die Testkasse ist noch nicht eingerichtet.",
  SCHON_AKTIV: "Dein Abo ist schon aktiv.",
  KEIN_SALON: "Lege zuerst deinen Salon an.",
  STRIPE_FEHLER: "Die Kasse ist gerade nicht erreichbar. Bitte versuch es später nochmal.",
};

export function AboBereich({ abo, zurueckVonKasse }: { abo: "aktiv" | "kein"; zurueckVonKasse: boolean }) {
  const starten = useAction(api.abo.startCheckout);
  const [fehler, setFehler] = useState<string | null>(null);
  const [laeuft, setLaeuft] = useState(false);

  return (
    <section className="space-y-4 rounded-2xl bg-white p-4" aria-labelledby="abo-titel">
      <p
        role="note"
        className="rounded-xl border-2 border-ink bg-yellow-100 p-3 font-semibold"
      >
        Testmodus, bitte nur Testkarten. Es wird kein echtes Geld abgebucht.
      </p>
      <h2 id="abo-titel">Salon-Abo</h2>
      {abo === "aktiv" ? (
        <p role="status">Dein Salon-Abo ist aktiv.</p>
      ) : (
        <>
          {zurueckVonKasse ? (
            <p role="status">
              Danke! Wir warten auf die Bestätigung von der Kasse. Das dauert meist wenige
              Sekunden, die Seite aktualisiert sich selbst.
            </p>
          ) : null}
          <p>
            <strong>{PREIS_TEXT}</strong> pro Salon, alle Mitarbeitenden inklusive. Die Zahlung
            läuft über Stripe. Mehr dazu in der Datenschutzerklärung.
          </p>
          {fehler ? (
            <p role="alert" className="font-semibold">
              {fehler}
            </p>
          ) : null}
          <Button
            type="button"
            disabled={laeuft}
            onClick={async () => {
              setFehler(null);
              setLaeuft(true);
              try {
                const adresse = await starten({});
                window.location.assign(adresse);
              } catch (err) {
                const code =
                  err instanceof ConvexError && typeof err.data?.code === "string" ? err.data.code : "";
                setFehler(FEHLERTEXTE[code] ?? "Das hat nicht geklappt. Bitte versuch es nochmal.");
                setLaeuft(false);
              }
            }}
          >
            {laeuft ? "Einen Moment …" : `Zahlungspflichtig bestellen (${PREIS_TEXT})`}
          </Button>
        </>
      )}
    </section>
  );
}
