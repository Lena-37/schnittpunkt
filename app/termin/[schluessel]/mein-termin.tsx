"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { OeffentlichConvex } from "../../_components/oeffentlich-convex";

const ZEITZONE = "Europe/Berlin";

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

export function MeinTermin({ schluessel }: { schluessel: string }) {
  return (
    <OeffentlichConvex>
      <Inhalt schluessel={schluessel} />
    </OeffentlichConvex>
  );
}

function Inhalt({ schluessel }: { schluessel: string }) {
  const termin = useQuery(api.termin.ansehen, { schluessel });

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
        <>
          <p className="mt-4 max-w-[62ch]">
            Du kannst diesen Termin bis {langesDatum(termin.verschiebbarBis)}, {uhrzeit(termin.verschiebbarBis)} Uhr
            selbst verschieben.
          </p>
          <p className="mt-2 max-w-[62ch] text-base">
            Hinweis: Das Verschieben selbst wird gerade erst gebaut und geht hier noch nicht.
          </p>
        </>
      ) : (
        <p className="mt-4 max-w-[62ch] font-semibold" role="note">
          Bitte ruf im Salon an. Weniger als 24 Stunden vor dem Termin geht das Verschieben nicht mehr online.
        </p>
      )}
    </>
  );
}
