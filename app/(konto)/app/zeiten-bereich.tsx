"use client";

import { useMutation, useQuery } from "convex/react";
import { ConvexError } from "convex/values";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";

const TAGE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];

type Zeile = { offen: boolean; von: string; bis: string };

const feld = "min-h-12 rounded-xl border border-ink/30 bg-white px-3 text-base";

function alsText(min: number) {
  const h = String(Math.floor(min / 60)).padStart(2, "0");
  const m = String(min % 60).padStart(2, "0");
  return `${h}:${m}`;
}

function alsMinuten(text: string) {
  const [h, m] = text.split(":").map(Number);
  return h * 60 + m;
}

// Vorschlag, solange noch nichts gespeichert ist: Montag bis Freitag 9 bis 18 Uhr.
function vorschlag(): Zeile[] {
  return TAGE.map((_, i) => ({ offen: i < 5, von: "09:00", bis: "18:00" }));
}

export function ZeitenBereich() {
  const gespeichert = useQuery(api.openingHours.mine);
  if (gespeichert === undefined) {
    return <p role="status">Einen Moment …</p>;
  }
  // Das Formular startet erst, wenn die gespeicherten Zeiten da sind.
  return <ZeitenFormular gespeichert={gespeichert} />;
}

function ZeitenFormular({
  gespeichert,
}: {
  gespeichert: { weekday: number; fromMinutes: number; toMinutes: number }[];
}) {
  const speichern = useMutation(api.openingHours.set);
  const [zeilen, setZeilen] = useState<Zeile[]>(() => {
    if (gespeichert.length === 0) return vorschlag();
    return TAGE.map((_, i) => {
      const z = gespeichert.find((g) => g.weekday === i);
      return z
        ? { offen: true, von: alsText(z.fromMinutes), bis: alsText(z.toMinutes) }
        : { offen: false, von: "09:00", bis: "18:00" };
    });
  });
  const [fehler, setFehler] = useState<string | null>(null);
  const [fertig, setFertig] = useState(false);
  const [sendet, setSendet] = useState(false);

  function aendern(i: number, teil: Partial<Zeile>) {
    setFertig(false);
    setZeilen((alt) => alt.map((z, j) => (j === i ? { ...z, ...teil } : z)));
  }

  return (
    <form
      className="space-y-4 rounded-2xl bg-white p-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setFehler(null);
        setFertig(false);
        const days = zeilen
          .map((z, weekday) => ({ z, weekday }))
          .filter(({ z }) => z.offen)
          .map(({ z, weekday }) => ({
            weekday,
            fromMinutes: alsMinuten(z.von),
            toMinutes: alsMinuten(z.bis),
          }));
        if (days.some((d) => d.fromMinutes >= d.toMinutes)) {
          setFehler("Bei jedem offenen Tag muss „bis“ später sein als „von“.");
          return;
        }
        setSendet(true);
        try {
          await speichern({ days });
          setFertig(true);
        } catch (err) {
          const code = err instanceof ConvexError && typeof err.data?.code === "string" ? err.data.code : "";
          setFehler(
            code === "ZEITEN_UNGUELTIG"
              ? "Diese Zeiten sind nicht gültig. Bitte prüfe von und bis."
              : "Das hat nicht geklappt. Bitte versuch es nochmal.",
          );
        } finally {
          setSendet(false);
        }
      }}
    >
      <fieldset className="space-y-4" disabled={sendet}>
        <legend className="sr-only">Öffnungszeiten pro Wochentag</legend>
        {TAGE.map((tag, i) => (
          <div key={tag} className="space-y-2">
            <label className="flex min-h-12 items-center gap-3 font-semibold">
              <input
                type="checkbox"
                className="size-6"
                checked={zeilen[i].offen}
                onChange={(e) => aendern(i, { offen: e.target.checked })}
              />
              {tag}
              {zeilen[i].offen ? "" : " (geschlossen)"}
            </label>
            {zeilen[i].offen ? (
              <div className="ml-9 flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2">
                  von
                  <input
                    type="time"
                    step={300}
                    className={feld}
                    value={zeilen[i].von}
                    onChange={(e) => aendern(i, { von: e.target.value })}
                    required
                  />
                </label>
                <label className="flex items-center gap-2">
                  bis
                  <input
                    type="time"
                    step={300}
                    className={feld}
                    value={zeilen[i].bis}
                    onChange={(e) => aendern(i, { bis: e.target.value })}
                    required
                  />
                </label>
              </div>
            ) : null}
          </div>
        ))}
      </fieldset>
      {fehler ? (
        <p role="alert" className="font-semibold">
          {fehler}
        </p>
      ) : null}
      {fertig ? <p role="status">Gespeichert.</p> : null}
      <Button type="submit" disabled={sendet}>
        {sendet ? "Wird gespeichert …" : "Öffnungszeiten speichern"}
      </Button>
    </form>
  );
}
