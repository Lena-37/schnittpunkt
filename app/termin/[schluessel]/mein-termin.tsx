"use client";

import { useMutation, useQuery } from "convex/react";
import { ConvexError } from "convex/values";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { OeffentlichConvex } from "../../_components/oeffentlich-convex";
import { dauerText, euro, heute, langesDatum, plusTage, uhrzeit } from "../../_components/zeit-anzeige";

const feld = "min-h-12 w-full rounded-xl border border-ink/30 bg-white px-4 text-base";

const FEHLERTEXTE: Record<string, string> = {
  ZEIT_VERGEBEN: "Diese Zeit ist leider schon vergeben. Bitte wähle eine andere.",
  FRIST_VORBEI: "Weniger als 24 Stunden vor dem Termin geht das Verschieben nicht mehr online. Bitte ruf im Salon an.",
  LINK_UNGUELTIG: "Zu diesem Link gibt es keinen Termin mehr. Bitte ruf im Salon an.",
  NICHT_GEFUNDEN: "Diese Leistung gibt es nicht mehr. Bitte lade die Seite neu.",
  UNVERAENDERT: "Das ist schon dein Termin. Bitte wähle eine andere Zeit oder Leistung.",
};

type Erfolg = { leistung: string; startsAt: number; endsAt: number };

export function MeinTermin({ schluessel }: { schluessel: string }) {
  return (
    <OeffentlichConvex>
      <Inhalt schluessel={schluessel} />
    </OeffentlichConvex>
  );
}

function Inhalt({ schluessel }: { schluessel: string }) {
  const termin = useQuery(api.termin.ansehen, { schluessel });
  const [erfolg, setErfolg] = useState<Erfolg | null>(null);

  if (termin === undefined) {
    return <p role="status" className="mt-6">Einen Moment …</p>;
  }
  if (termin === null) {
    // Gleiche Meldung für falschen, abgesagten und abgelaufenen Link.
    return (
      <>
        <h1 className="font-display mt-6 text-[2rem] leading-tight font-bold text-ink">Link ungültig</h1>
        <p className="mt-4 max-w-[62ch]">
          Zu diesem Link gibt es keinen Termin mehr. Bitte prüfe den Link oder ruf im Salon an.
        </p>
      </>
    );
  }
  return (
    <>
      <h1 className="font-display mt-6 text-[2rem] leading-tight font-bold text-ink">Dein Termin</h1>
      {erfolg ? (
        <p className="mt-4 rounded-xl bg-white p-4 font-semibold ring-2 ring-ink" role="status">
          Dein Termin ist verschoben: {erfolg.leistung}, {langesDatum(erfolg.startsAt)}, {uhrzeit(erfolg.startsAt)}{" "}
          bis {uhrzeit(erfolg.endsAt)} Uhr.
        </p>
      ) : null}
      <div className="mt-4 rounded-xl bg-white p-4" role="status">
        <p className="font-semibold">{termin.leistung}</p>
        <p>{langesDatum(termin.startsAt)}</p>
        <p>
          {uhrzeit(termin.startsAt)} bis {uhrzeit(termin.endsAt)} Uhr
        </p>
        <p className="mt-2">{termin.salon}</p>
        <p>{termin.adresse}</p>
        <p className="mt-2">Gebucht auf den Namen {termin.name}</p>
      </div>
      {termin.verschiebbar ? (
        <Verschieben
          schluessel={schluessel}
          termin={termin}
          onVerschoben={setErfolg}
          onNeuerVersuch={() => setErfolg(null)}
        />
      ) : (
        <p className="mt-4 max-w-[62ch] font-semibold" role="note">
          Bitte ruf im Salon an. Weniger als 24 Stunden vor dem Termin geht das Verschieben nicht mehr online.
        </p>
      )}
    </>
  );
}

function Verschieben({
  schluessel,
  termin,
  onVerschoben,
  onNeuerVersuch,
}: {
  schluessel: string;
  termin: {
    leistungId: Id<"services">;
    verschiebbarBis: number;
    leistungen: { _id: Id<"services">; name: string; durationMinutes: number; priceCents: number }[];
  };
  onVerschoben: (e: Erfolg) => void;
  onNeuerVersuch: () => void;
}) {
  const verschieben = useMutation(api.termin.verschieben);
  const [fehler, setFehler] = useState<string | null>(null);
  const [sendet, setSendet] = useState(false);
  const [serviceId, setServiceId] = useState<Id<"services"> | null>(
    termin.leistungen.some((l) => l._id === termin.leistungId) ? termin.leistungId : null,
  );
  const [datum, setDatum] = useState("");
  const [startsAt, setStartsAt] = useState<number | null>(null);

  const von = heute();
  const bis = plusTage(von, 60);
  const zeiten = useQuery(
    api.termin.freieZeiten,
    serviceId !== null && datum !== "" ? { schluessel, serviceId, datum } : "skip",
  );
  // Eine gewählte Zeit, die inzwischen weg ist (jemand war schneller), gilt nicht mehr.
  const zeitGueltig = startsAt !== null && zeiten?.includes(startsAt);
  // Verschwindet die gewählte Zeit, während die Kundin noch überlegt, sagt die Seite es ausdrücklich.
  const zeitWeg = startsAt !== null && zeiten !== undefined && !zeiten.includes(startsAt);
  const anzeigeFehler = fehler ?? (zeitWeg ? FEHLERTEXTE.ZEIT_VERGEBEN : null);
  const neueLeistung = termin.leistungen.find((l) => l._id === serviceId);

  return (
    <form
      className="mt-8 space-y-8"
      onSubmit={async (e) => {
        e.preventDefault();
        if (serviceId === null || startsAt === null || !zeitGueltig) return;
        onNeuerVersuch();
        setFehler(null);
        setSendet(true);
        try {
          const antwort = await verschieben({ schluessel, serviceId, datum, startsAt });
          onVerschoben(antwort);
          setDatum("");
          setStartsAt(null);
        } catch (err) {
          const code = err instanceof ConvexError && typeof err.data?.code === "string" ? err.data.code : "";
          setFehler(FEHLERTEXTE[code] ?? "Das hat nicht geklappt. Bitte versuch es nochmal.");
          if (code === "ZEIT_VERGEBEN") setStartsAt(null);
        } finally {
          setSendet(false);
        }
      }}
    >
      <h2 className="font-display text-2xl font-bold">Termin verschieben</h2>
      <p className="max-w-[62ch]">
        Du kannst diesen Termin bis {langesDatum(termin.verschiebbarBis)}, {uhrzeit(termin.verschiebbarBis)} Uhr
        selbst verschieben.
      </p>

      <fieldset className="space-y-3">
        <legend className="font-display text-xl font-bold">1. Welche Leistung?</legend>
        {termin.leistungen.map((l) => (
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
            <span className="flex-1 font-semibold">
              {l.name}
              {l._id === termin.leistungId ? " (bisher)" : ""}
            </span>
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

      {zeitGueltig && neueLeistung ? (
        <div className="space-y-3">
          <h3 className="font-display text-xl font-bold">Dein neuer Termin</h3>
          <div className="rounded-xl bg-white p-4" role="status">
            <p className="font-semibold">{neueLeistung.name}</p>
            <p>{langesDatum(startsAt)}</p>
            <p>
              {uhrzeit(startsAt)} bis {uhrzeit(startsAt + neueLeistung.durationMinutes * 60 * 1000)} Uhr
            </p>
          </div>
          {fehler ? (
            <p role="alert" className="font-semibold">
              {fehler}
            </p>
          ) : null}
          <Button type="submit" disabled={sendet}>
            {sendet ? "Wird verschoben …" : "Neuen Termin bestätigen"}
          </Button>
        </div>
      ) : anzeigeFehler ? (
        <p role="alert" className="font-semibold">
          {anzeigeFehler}
        </p>
      ) : null}
    </form>
  );
}
