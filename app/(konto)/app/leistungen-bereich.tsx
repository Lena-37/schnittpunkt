"use client";

import { useMutation, useQuery } from "convex/react";
import { ConvexError } from "convex/values";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";

const FEHLERTEXTE: Record<string, string> = {
  NAME_UNGUELTIG: "Der Name braucht 2 bis 60 Zeichen.",
  DAUER_UNGUELTIG: "Die Dauer muss zwischen 5 Minuten und 8 Stunden liegen, in 5-Minuten-Schritten.",
  PREIS_UNGUELTIG: "Der Preis muss zwischen 0 und 1.000 Euro liegen.",
  NAME_DOPPELT: "Diese Leistung gibt es schon.",
  ZU_VIELE: "Du hast die Höchstzahl von 50 Leistungen erreicht.",
  KEIN_SALON: "Lege zuerst deinen Salon an.",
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

// "25", "25,50" oder "25.5" in Cent. Ungültig: NaN.
function preisInCent(text: string) {
  const t = text.trim().replace(",", ".");
  if (!/^\d{1,4}(\.\d{1,2})?$/.test(t)) return Number.NaN;
  return Math.round(Number(t) * 100);
}

export function LeistungenBereich() {
  const leistungen = useQuery(api.services.mine);
  const anlegen = useMutation(api.services.create);
  const schalten = useMutation(api.services.setActive);
  const [name, setName] = useState("");
  const [dauer, setDauer] = useState("45");
  const [preis, setPreis] = useState("");
  const [fehler, setFehler] = useState<string | null>(null);
  const [sendet, setSendet] = useState(false);

  function fehlerText(err: unknown) {
    const code = err instanceof ConvexError && typeof err.data?.code === "string" ? err.data.code : "";
    return FEHLERTEXTE[code] ?? "Das hat nicht geklappt. Bitte versuch es nochmal.";
  }

  return (
    <section className="space-y-4" aria-labelledby="leistungen-titel">
      <h2 id="leistungen-titel">Leistungen</h2>

      {leistungen === undefined ? (
        <p role="status">Einen Moment …</p>
      ) : leistungen.length === 0 ? (
        <p>Noch keine Leistung eingetragen. Zum Beispiel „Damenschnitt“, 45 Minuten, 40 Euro.</p>
      ) : (
        <ul className="space-y-3">
          {leistungen.map((l) => (
            <li
              key={l._id}
              className="!ml-0 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 !list-none"
            >
              <div>
                <p className={l.active ? "font-semibold" : "font-semibold text-muted line-through"}>
                  {l.name}
                </p>
                <p className="text-muted">
                  {dauerText(l.durationMinutes)} · {euro(l.priceCents)}
                  {l.active ? "" : " · ausgeschaltet"}
                </p>
              </div>
              <Button
                type="button"
                variant="secondary"
                onClick={async () => {
                  setFehler(null);
                  try {
                    await schalten({ serviceId: l._id as Id<"services">, active: !l.active });
                  } catch (err) {
                    setFehler(fehlerText(err));
                  }
                }}
              >
                {l.active ? "Ausschalten" : "Einschalten"}
              </Button>
            </li>
          ))}
        </ul>
      )}

      <form
        className="space-y-4 rounded-2xl bg-white p-4"
        onSubmit={async (e) => {
          e.preventDefault();
          setFehler(null);
          const cents = preisInCent(preis);
          const minuten = Number(dauer);
          if (Number.isNaN(cents)) {
            setFehler("Bitte gib den Preis in Euro an, zum Beispiel 40 oder 40,50.");
            return;
          }
          setSendet(true);
          try {
            await anlegen({ name, durationMinutes: minuten, priceCents: cents });
            setName("");
            setPreis("");
          } catch (err) {
            setFehler(fehlerText(err));
          } finally {
            setSendet(false);
          }
        }}
      >
        <h3 className="font-display text-xl font-bold">Leistung hinzufügen</h3>
        <div className="space-y-2">
          <label htmlFor="leistung-name" className="block font-semibold">
            Name
          </label>
          <input
            id="leistung-name"
            className={feld}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={sendet}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="leistung-dauer" className="block font-semibold">
            Dauer in Minuten
          </label>
          <input
            id="leistung-dauer"
            className={feld}
            type="number"
            inputMode="numeric"
            min={5}
            max={480}
            step={5}
            value={dauer}
            onChange={(e) => setDauer(e.target.value)}
            required
            disabled={sendet}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="leistung-preis" className="block font-semibold">
            Preis in Euro
          </label>
          <input
            id="leistung-preis"
            className={feld}
            inputMode="decimal"
            placeholder="40"
            value={preis}
            onChange={(e) => setPreis(e.target.value)}
            required
            disabled={sendet}
          />
        </div>
        {fehler ? (
          <p role="alert" className="font-semibold">
            {fehler}
          </p>
        ) : null}
        <Button type="submit" disabled={sendet}>
          {sendet ? "Wird gespeichert …" : "Leistung speichern"}
        </Button>
      </form>
    </section>
  );
}
