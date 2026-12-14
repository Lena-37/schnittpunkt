"use client";

import { useMutation, useQuery } from "convex/react";
import { ConvexError } from "convex/values";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import { AboBereich } from "./abo-bereich";
import { KalenderBereich } from "./kalender-bereich";
import { LeistungenBereich } from "./leistungen-bereich";
import { ZeitenBereich } from "./zeiten-bereich";

const FEHLERTEXTE: Record<string, string> = {
  NAME_UNGUELTIG: "Der Name braucht 2 bis 80 Zeichen.",
  ADRESSE_UNGUELTIG: "Die Adresse braucht 5 bis 200 Zeichen.",
  KUERZEL_UNGUELTIG:
    "Das Kürzel darf 3 bis 30 Zeichen haben: Kleinbuchstaben, Ziffern und Bindestriche, nicht am Anfang oder Ende.",
  KUERZEL_RESERVIERT: "Dieses Kürzel ist schon vergeben. Nimm ein anderes.",
  KUERZEL_BELEGT: "Dieses Kürzel ist schon vergeben. Nimm ein anderes.",
  SCHON_VORHANDEN: "Du hast schon einen Salon.",
};

// Aus dem Namen einen Vorschlag für das Kürzel machen (ohne Umlaute und Sonderzeichen).
function kuerzelAusName(name: string) {
  return name
    .toLowerCase()
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 30);
}

const feld = "min-h-12 w-full rounded-xl border border-ink/30 bg-white px-4 text-base";

// Telefonnummer des Salons: Kundinnen sehen sie auf der Buchungsseite und bei „Bitte ruf im Salon an“.
function TelefonBereich({ telefon }: { telefon: string | null }) {
  const setzen = useMutation(api.salons.telefonSetzen);
  const [wert, setWert] = useState(telefon ?? "");
  const [meldung, setMeldung] = useState<string | null>(null);
  const [sendet, setSendet] = useState(false);

  return (
    <form
      className="space-y-2"
      onSubmit={async (e) => {
        e.preventDefault();
        setMeldung(null);
        setSendet(true);
        try {
          await setzen({ telefon: wert });
          setMeldung(wert.trim() === "" ? "Telefonnummer gelöscht." : "Telefonnummer gespeichert.");
        } catch (err) {
          const code =
            err instanceof ConvexError && typeof err.data?.code === "string" ? err.data.code : "";
          setMeldung(
            code === "TELEFON_UNGUELTIG"
              ? "Bitte gib eine Telefonnummer mit 6 bis 15 Ziffern ein, zum Beispiel 030 123456."
              : "Das hat nicht geklappt. Bitte versuch es nochmal.",
          );
        } finally {
          setSendet(false);
        }
      }}
    >
      <label htmlFor="salon-telefon" className="block font-semibold">
        Telefonnummer des Salons
      </label>
      <input
        id="salon-telefon"
        type="tel"
        className={feld}
        value={wert}
        onChange={(e) => setWert(e.target.value)}
        autoComplete="tel"
        maxLength={30}
        disabled={sendet}
      />
      <p className="text-muted">Kundinnen sehen sie, wenn sie im Salon anrufen sollen. Leer lassen zum Löschen.</p>
      <Button type="submit" variant="secondary" disabled={sendet}>
        {sendet ? "Wird gespeichert …" : "Telefonnummer speichern"}
      </Button>
      {meldung ? (
        <p role="status" className="font-semibold">
          {meldung}
        </p>
      ) : null}
    </form>
  );
}

export function SalonBereich() {
  const salon = useQuery(api.salons.mine);
  const anlegen = useMutation(api.salons.create);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [slug, setSlug] = useState("");
  const [slugVonHand, setSlugVonHand] = useState(false);
  const [fehler, setFehler] = useState<string | null>(null);
  const [sendet, setSendet] = useState(false);

  if (salon === undefined) {
    return <p role="status">Einen Moment …</p>;
  }

  if (salon !== null) {
    return (
      <div className="space-y-4">
        <h2>{salon.name}</h2>
        <p>{salon.address}</p>
        <TelefonBereich telefon={salon.telefon} />
        <p>
          Dein Buchungslink:{" "}
          <a href={`/${salon.slug}`} className="font-semibold underline underline-offset-4">
            /{salon.slug}
          </a>
        </p>
        <AboBereich
          abo={salon.abo}
          kuendigt={salon.kuendigt}
          zurueckVonKasse={
            typeof window !== "undefined" && new URLSearchParams(window.location.search).has("bezahlt")
          }
        />
        <section className="space-y-4" aria-labelledby="kalender-titel">
          <h2 id="kalender-titel">Kalender</h2>
          <KalenderBereich />
        </section>
        <LeistungenBereich />
        <section className="space-y-4" aria-labelledby="zeiten-titel">
          <h2 id="zeiten-titel">Öffnungszeiten</h2>
          <ZeitenBereich />
        </section>
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setFehler(null);
        setSendet(true);
        try {
          await anlegen({ name, address, slug });
        } catch (err) {
          const code =
            err instanceof ConvexError && typeof err.data?.code === "string" ? err.data.code : "";
          setFehler(FEHLERTEXTE[code] ?? "Das hat nicht geklappt. Bitte versuch es nochmal.");
        } finally {
          setSendet(false);
        }
      }}
    >
      <h2>Salon anlegen</h2>
      <div className="space-y-2">
        <label htmlFor="salon-name" className="block font-semibold">
          Name des Salons
        </label>
        <input
          id="salon-name"
          className={feld}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (!slugVonHand) setSlug(kuerzelAusName(e.target.value));
          }}
          required
          disabled={sendet}
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="salon-adresse" className="block font-semibold">
          Adresse
        </label>
        <input
          id="salon-adresse"
          className={feld}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          autoComplete="street-address"
          required
          disabled={sendet}
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="salon-kuerzel" className="block font-semibold">
          Kürzel für deinen Buchungslink
        </label>
        <input
          id="salon-kuerzel"
          className={feld}
          value={slug}
          onChange={(e) => {
            setSlug(e.target.value.toLowerCase());
            setSlugVonHand(true);
          }}
          required
          disabled={sendet}
        />
        <p className="text-muted">Zum Beispiel „haarwerk-anna“. Nur Kleinbuchstaben, Ziffern und Bindestriche.</p>
      </div>
      {fehler ? (
        <p role="alert" className="font-semibold">
          {fehler}
        </p>
      ) : null}
      <Button type="submit" disabled={sendet}>
        {sendet ? "Wird angelegt …" : "Salon anlegen"}
      </Button>
    </form>
  );
}
