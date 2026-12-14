"use client";

import { useMutation, useQuery } from "convex/react";
import { ConvexError } from "convex/values";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { OeffentlichConvex } from "../_components/oeffentlich-convex";
import { SalonTelefon } from "../_components/salon-telefon";

const ZEITZONE = "Europe/Berlin";

const FEHLERTEXTE: Record<string, string> = {
  ZEIT_VERGEBEN: "Diese Zeit ist leider gerade vergeben. Bitte wähle eine andere.",
  NAME_UNGUELTIG: "Bitte gib deinen Namen an (2 bis 60 Zeichen).",
  KONTAKT_UNGUELTIG: "Bitte gib eine gültige E-Mail-Adresse oder Telefonnummer an.",
  ZU_VIELE_TERMINE: "Für diesen Kontakt gibt es schon drei kommende Termine. Bitte ruf im Salon an.",
  ZU_VIEL_ANDRANG: "Gerade wird sehr viel gebucht. Bitte versuche es in einer Stunde noch einmal oder ruf im Salon an.",
  NICHT_GEFUNDEN: "Diese Leistung gibt es nicht mehr. Bitte lade die Seite neu.",
};

const feld = "min-h-12 w-full rounded-xl border border-ink/30 bg-white px-4 text-base";

function euro(cents: number) {
  return (cents / 100).toLocaleString("de-DE", { style: "currency", currency: "EUR" });
}

function dauerText(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (h === 0) return `${m} Min.`;
  return m === 0 ? `${h} Std.` : `${h} Std. ${m} Min.`;
}

// Heutiges Datum in Berlin als "JJJJ-MM-TT".
function heute() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: ZEITZONE }).format(new Date());
}

function plusTage(datum: string, n: number) {
  const [j, m, d] = datum.split("-").map(Number);
  return new Date(Date.UTC(j, m - 1, d + n)).toISOString().slice(0, 10);
}

function uhrzeit(ms: number) {
  return new Date(ms).toLocaleTimeString("de-DE", { timeZone: ZEITZONE, hour: "2-digit", minute: "2-digit" });
}

function langesDatum(ms: number) {
  return new Date(ms).toLocaleDateString("de-DE", {
    timeZone: ZEITZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function Buchung({ kuerzel }: { kuerzel: string }) {
  return (
    <OeffentlichConvex>
      <Seite kuerzel={kuerzel} />
    </OeffentlichConvex>
  );
}

type Gebucht = { cancelToken: string; startsAt: number; leistung: string; salon: string };

function Seite({ kuerzel }: { kuerzel: string }) {
  const salon = useQuery(api.buchen.salon, { kuerzel });
  const [gebucht, setGebucht] = useState<Gebucht | null>(null);

  if (salon === undefined) {
    return <p role="status" className="mt-6">Einen Moment …</p>;
  }
  if (salon === null) {
    return (
      <>
        <h1 className="font-display mt-6 text-[2rem] leading-tight font-bold text-ink">Salon nicht gefunden</h1>
        <p className="mt-4 max-w-[62ch]">Diese Adresse gehört zu keinem Salon. Bitte prüfe den Link.</p>
      </>
    );
  }
  if (gebucht !== null) {
    return <Bestaetigung gebucht={gebucht} />;
  }
  return (
    <>
      <h1 className="font-display mt-6 text-[2rem] leading-tight font-bold text-ink">{salon.name}</h1>
      <p className="mt-2">{salon.address}</p>
      {salon.telefon !== null ? (
        <p>
          Telefon: <SalonTelefon telefon={salon.telefon} />
        </p>
      ) : null}
      <p className="mt-4 rounded-xl bg-white p-4 text-base" role="note">
        Schnittpunkt ist ein Übungsprojekt. Hier wird kein echter Termin gemacht.
      </p>
      {salon.leistungen.length === 0 ? (
        <p className="mt-6">Dieser Salon hat noch keine Leistungen zum Buchen eingetragen.</p>
      ) : (
        <Formular
          kuerzel={kuerzel}
          leistungen={salon.leistungen}
          maxTageVoraus={salon.maxTageVoraus}
          onGebucht={setGebucht}
        />
      )}
    </>
  );
}

function Formular({
  kuerzel,
  leistungen,
  maxTageVoraus,
  onGebucht,
}: {
  kuerzel: string;
  leistungen: { _id: Id<"services">; name: string; durationMinutes: number; priceCents: number }[];
  maxTageVoraus: number;
  onGebucht: (g: Gebucht) => void;
}) {
  const buchen = useMutation(api.buchen.buchen);
  const [serviceId, setServiceId] = useState<Id<"services"> | null>(null);
  const [datum, setDatum] = useState("");
  const [startsAt, setStartsAt] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [kontakt, setKontakt] = useState("");
  const [fehler, setFehler] = useState<string | null>(null);
  const [sendet, setSendet] = useState(false);

  const von = heute();
  const bis = plusTage(von, maxTageVoraus);
  const zeiten = useQuery(
    api.buchen.freieZeiten,
    serviceId !== null && datum !== "" ? { kuerzel, serviceId, datum } : "skip",
  );

  // Eine gewählte Zeit, die inzwischen weg ist (jemand war schneller), gilt nicht mehr.
  const zeitGueltig = startsAt !== null && zeiten?.includes(startsAt);

  return (
    <form
      className="mt-6 space-y-8"
      onSubmit={async (e) => {
        e.preventDefault();
        if (serviceId === null || startsAt === null || !zeitGueltig) return;
        setFehler(null);
        setSendet(true);
        try {
          const antwort = await buchen({
            kuerzel,
            serviceId,
            startsAt,
            datum,
            customerName: name,
            customerContact: kontakt,
          });
          onGebucht(antwort);
        } catch (err) {
          const code = err instanceof ConvexError && typeof err.data?.code === "string" ? err.data.code : "";
          setFehler(FEHLERTEXTE[code] ?? "Das hat nicht geklappt. Bitte versuch es nochmal.");
          if (code === "ZEIT_VERGEBEN") setStartsAt(null);
        } finally {
          setSendet(false);
        }
      }}
    >
      <fieldset className="space-y-3">
        <legend className="font-display text-xl font-bold">1. Was möchtest du buchen?</legend>
        {leistungen.map((l) => (
          <label
            key={l._id}
            className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl bg-white p-4 has-[:checked]:ring-2 has-[:checked]:ring-ink"
          >
            <input
              type="radio"
              name="leistung"
              className="size-5"
              checked={serviceId === l._id}
              onChange={() => {
                setServiceId(l._id);
                setStartsAt(null);
              }}
            />
            <span className="flex-1 font-semibold">{l.name}</span>
            <span>
              {dauerText(l.durationMinutes)} · {euro(l.priceCents)}
            </span>
          </label>
        ))}
      </fieldset>

      {serviceId !== null ? (
        <fieldset className="space-y-3">
          <legend className="font-display text-xl font-bold">2. Welcher Tag?</legend>
          <input
            type="date"
            className={feld}
            aria-label="Tag"
            min={von}
            max={bis}
            value={datum}
            onChange={(e) => {
              setDatum(e.target.value);
              setStartsAt(null);
            }}
          />
        </fieldset>
      ) : null}

      {serviceId !== null && datum !== "" ? (
        <fieldset className="space-y-3">
          <legend className="font-display text-xl font-bold">3. Welche Uhrzeit?</legend>
          {zeiten === undefined ? (
            <p role="status">Einen Moment …</p>
          ) : zeiten.length === 0 ? (
            <p>An diesem Tag ist nichts frei. Bitte wähle einen anderen Tag.</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {zeiten.map((z) => (
                <button
                  key={z}
                  type="button"
                  aria-pressed={startsAt === z}
                  onClick={() => setStartsAt(z)}
                  className="min-h-12 min-w-20 rounded-xl border border-ink/30 bg-white px-4 text-base font-semibold aria-pressed:bg-ink aria-pressed:text-white"
                >
                  {uhrzeit(z)}
                </button>
              ))}
            </div>
          )}
        </fieldset>
      ) : null}

      {zeitGueltig ? (
        <fieldset className="space-y-4">
          <legend className="font-display text-xl font-bold">4. Deine Angaben</legend>
          <label className="block space-y-2">
            <span className="font-semibold">Dein Name</span>
            <input
              className={feld}
              autoComplete="name"
              required
              minLength={2}
              maxLength={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="block space-y-2">
            <span className="font-semibold">E-Mail oder Telefonnummer</span>
            <input
              className={feld}
              autoComplete="email"
              required
              value={kontakt}
              onChange={(e) => setKontakt(e.target.value)}
            />
          </label>
          <p className="max-w-[62ch] text-base">
            Wir speichern deinen Namen und deinen Kontakt nur für diesen Termin. Mehr steht in der{" "}
            <Link href="/datenschutz" className="underline underline-offset-4">
              Datenschutzerklärung
            </Link>
            .
          </p>
          {fehler ? (
            <p role="alert" className="font-semibold">
              {fehler}
            </p>
          ) : null}
          <Button type="submit" disabled={sendet}>
            {sendet ? "Wird gebucht …" : "Termin verbindlich buchen"}
          </Button>
        </fieldset>
      ) : fehler ? (
        <p role="alert" className="font-semibold">
          {fehler}
        </p>
      ) : null}
    </form>
  );
}

function Bestaetigung({ gebucht }: { gebucht: Gebucht }) {
  const link = typeof window === "undefined" ? "" : `${window.location.origin}/termin/${gebucht.cancelToken}`;
  return (
    <>
      <h1 className="font-display mt-6 text-[2rem] leading-tight font-bold text-ink">Dein Termin ist gebucht</h1>
      <div className="mt-4 rounded-xl bg-white p-4" role="status">
        <p className="font-semibold">{gebucht.leistung}</p>
        <p>{langesDatum(gebucht.startsAt)}</p>
        <p>{uhrzeit(gebucht.startsAt)} Uhr</p>
        <p>{gebucht.salon}</p>
      </div>
      <h2 className="font-display mt-8 text-xl font-bold">Dein persönlicher Link</h2>
      <p className="mt-2 max-w-[62ch]">
        Mit diesem Link kannst du den Termin später selbst verschieben. Speichere ihn, zum Beispiel als
        Lesezeichen. Wer den Link hat, kann deinen Termin ändern, gib ihn also nicht weiter.
      </p>
      <p className="mt-3 rounded-xl bg-white p-4 text-base break-all">
        <a href={link} className="underline underline-offset-4">
          {link}
        </a>
      </p>
    </>
  );
}
