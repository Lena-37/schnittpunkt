"use client";

import { useQuery } from "convex/react";
import { useState } from "react";
import { api } from "@/convex/_generated/api";
import { langesDatum as datumVonMs } from "@/app/_components/zeit-anzeige";

const ZEITZONE = "Europe/Berlin";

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

function langesDatum(datum: string) {
  const [j, m, d] = datum.split("-").map(Number);
  return new Date(Date.UTC(j, m - 1, d, 12)).toLocaleDateString("de-DE", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const knopf =
  "min-h-12 rounded-xl border border-ink/30 bg-white px-4 text-base font-semibold hover:bg-bg";

export function KalenderBereich() {
  const [datum, setDatum] = useState(heute);
  const termine = useQuery(api.kalender.tag, { datum });

  return (
    <div className="space-y-4 rounded-2xl bg-white p-4">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={knopf} onClick={() => setDatum(plusTage(datum, -1))}>
          ← Tag davor
        </button>
        <button type="button" className={knopf} onClick={() => setDatum(heute())}>
          Heute
        </button>
        <button type="button" className={knopf} onClick={() => setDatum(plusTage(datum, 1))}>
          Tag danach →
        </button>
      </div>
      <label className="block space-y-2">
        <span className="font-semibold">Tag</span>
        <input
          type="date"
          className="min-h-12 w-full rounded-xl border border-ink/30 bg-white px-4 text-base"
          value={datum}
          onChange={(e) => e.target.value && setDatum(e.target.value)}
        />
      </label>
      <h3 className="font-display text-lg font-bold">{langesDatum(datum)}</h3>
      {termine === undefined ? (
        <p role="status">Einen Moment …</p>
      ) : termine.length === 0 ? (
        <p>An diesem Tag sind keine Termine eingetragen.</p>
      ) : (
        <ul className="space-y-3">
          {termine.map((t) => (
            <li key={t._id} className="!ml-0 rounded-xl bg-bg p-4 !list-none">
              <p className={t.status === "abgesagt" ? "font-semibold line-through" : "font-semibold"}>
                {uhrzeit(t.startsAt)} bis {uhrzeit(t.endsAt)} Uhr · {t.leistung}
                {t.status === "abgesagt" ? " (abgesagt)" : ""}
              </p>
              {t.verschobenAm !== undefined && t.status !== "abgesagt" ? (
                <p className="font-semibold">
                  <span className="rounded-md border border-ink px-2 py-0.5 text-sm">verschoben</span>{" "}
                  <span className="text-base font-normal">
                    Die Kundin hat den Termin am {datumVonMs(t.verschobenAm)}, {uhrzeit(t.verschobenAm)} Uhr selbst
                    verschoben.
                  </span>
                </p>
              ) : null}
              <p>{t.customerName}</p>
              <p className="break-all">{t.customerContact}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
