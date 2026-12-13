"use client";

import { useAction } from "convex/react";
import { ConvexError } from "convex/values";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";

// Der Preis steht nur hier und bei Stripe (STRIPE_PRICE_ID). Beide müssen übereinstimmen.
const PREIS_TEXT = "19 € im Monat";

const FEHLERTEXTE: Record<string, string> = {
  NICHT_EINGERICHTET: "Die Testkasse ist noch nicht eingerichtet.",
  SCHON_AKTIV: "Dein Abo ist schon aktiv.",
  KEIN_SALON: "Lege zuerst deinen Salon an.",
  KEIN_ABO: "Du hast kein aktives Abo.",
  ZUSTIMMUNG_FEHLT: "Bitte stimme zuerst den AGB und dem sofortigen Beginn zu.",
  STRIPE_FEHLER:"Die Kasse ist gerade nicht erreichbar. Bitte versuch es später nochmal.",
};

export function AboBereich({
  abo,
  kuendigt,
  zurueckVonKasse,
}: {
  abo: "aktiv" | "kein";
  kuendigt: boolean;
  zurueckVonKasse: boolean;
}) {
  const starten = useAction(api.abo.startCheckout);
  const kuendigen = useAction(api.abo.kuendigen);
  const [fehler, setFehler] = useState<string | null>(null);
  const [laeuft, setLaeuft] = useState(false);
  const [sicher, setSicher] = useState(false);
  const [zugestimmt, setZugestimmt] = useState(false);

  return (
    <section className="space-y-4 rounded-2xl bg-white p-4" aria-labelledby="abo-titel">
      <p
        role="note"
        className="rounded-xl border-2 border-ink bg-yellow-100 p-3 font-semibold"
      >
        Testmodus, bitte nur Testkarten. Es wird kein echtes Geld abgebucht.
      </p>
      <h2 id="abo-titel">Salon-Abo</h2>
      {abo === "aktiv" && kuendigt ? (
        <p role="status">
          Dein Abo ist gekündigt. Es läuft noch bis zum Ende des bezahlten Monats, danach endet es
          von selbst.
        </p>
      ) : abo === "aktiv" ? (
        <div className="space-y-4">
          <p role="status">Dein Salon-Abo ist aktiv.</p>
          {fehler ? (
            <p role="alert" className="font-semibold">
              {fehler}
            </p>
          ) : null}
          {sicher ? (
            <div className="space-y-3">
              <p className="font-semibold">
                Willst du das Abo wirklich kündigen? Es läuft bis zum Ende des bezahlten Monats weiter.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  disabled={laeuft}
                  onClick={async () => {
                    setFehler(null);
                    setLaeuft(true);
                    try {
                      await kuendigen({});
                    } catch (err) {
                      const code =
                        err instanceof ConvexError && typeof err.data?.code === "string"
                          ? err.data.code
                          : "";
                      setFehler(FEHLERTEXTE[code] ?? "Das hat nicht geklappt. Bitte versuch es nochmal.");
                    } finally {
                      setLaeuft(false);
                      setSicher(false);
                    }
                  }}
                >
                  {laeuft ? "Einen Moment …" : "Ja, jetzt kündigen"}
                </Button>
                <Button type="button" variant="secondary" disabled={laeuft} onClick={() => setSicher(false)}>
                  Nein, behalten
                </Button>
              </div>
            </div>
          ) : (
            <Button type="button" variant="secondary" onClick={() => setSicher(true)}>
              Abo kündigen
            </Button>
          )}
        </div>
      ) : (
        <>
          {zurueckVonKasse ? (
            <p role="status">
              Danke! Wir warten auf die Bestätigung von der Kasse. Das dauert meist wenige
              Sekunden, die Seite aktualisiert sich selbst.
            </p>
          ) : null}
          <p>
            <strong>{PREIS_TEXT}</strong> (Endpreis, gemäß § 19 UStG ohne Umsatzsteuer) pro Salon, alle Mitarbeitenden inklusive. Die Zahlung
            läuft über Stripe. Mehr dazu in der Datenschutzerklärung.
          </p>
          {fehler ? (
            <p role="alert" className="font-semibold">
              {fehler}
            </p>
          ) : null}
          <label className="flex min-h-12 items-start gap-3">
            <input
              type="checkbox"
              checked={zugestimmt}
              onChange={(e) => setZugestimmt(e.target.checked)}
              className="mt-1 size-6 shrink-0"
            />
            <span>
              Ich habe die{" "}
              <a href="/agb" target="_blank" rel="noopener" className="underline underline-offset-4">
                AGB und die Widerrufsbelehrung
              </a>{" "}
              gelesen und stimme ihnen zu. Ich verlange ausdrücklich, dass Schnittpunkt sofort mit der
              Leistung beginnt. Mir ist bekannt, dass ich bei einem Widerruf den bis dahin genutzten
              Teil bezahlen muss und mein Widerrufsrecht bei vollständiger Erfüllung erlischt.
            </span>
          </label>
          <Button
            type="button"
            disabled={laeuft || !zugestimmt}
            onClick={async () => {
              setFehler(null);
              setLaeuft(true);
              try {
                const adresse = await starten({ zugestimmt });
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
