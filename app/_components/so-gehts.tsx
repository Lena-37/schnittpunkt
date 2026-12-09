// Abschnitt 3 der Landingpage: "So geht's" (docs/LANDING.md, docs/DESIGN-LANDING.md).
// Texte stammen aus docs/LANDING.md. Das sanfte Erscheinen steht in erscheinen.tsx und globals.css.
import { Erscheinen } from "./erscheinen";

const schritte = [
  {
    titel: "Leistungen eintragen",
    text: "Name, Dauer und Preis, zum Beispiel Damenschnitt, 45 Minuten.",
  },
  {
    titel: "Link teilen",
    text: "Dein eigener Buchungslink für Instagram, WhatsApp oder den Spiegel im Salon.",
  },
  {
    titel: "Sofort im Kalender",
    text: "Jede neue Buchung steht direkt in deinem Tageskalender.",
  },
];

export function SoGehts() {
  return (
    <section
      id="so-gehts"
      aria-labelledby="so-gehts-titel"
      className="bg-bg py-[clamp(5rem,12vw,9rem)]"
    >
      <div className="mx-auto w-full max-w-[1120px] px-6 sm:px-8 lg:px-12">
        <h2
          id="so-gehts-titel"
          className="font-display text-[2rem] leading-tight font-bold text-ink"
        >
          So geht’s
        </h2>
        <p className="mt-6 max-w-[62ch] text-base text-muted">
          Leistungen eintragen, Link teilen, Buchungen erscheinen sofort.
        </p>
        <p className="mt-4 max-w-[62ch] text-base text-muted">
          Noch in Arbeit: So soll es werden, gebaut ist es noch nicht.
        </p>

        <Erscheinen className="schritte mt-12 grid gap-6 md:grid-cols-3">
          {schritte.map((schritt, i) => (
            <li
              key={schritt.titel}
              style={{ "--i": i } as React.CSSProperties}
              className="schritt relative isolate flex flex-col p-6 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="font-display text-[2rem] leading-none font-bold text-violet"
              >
                {i + 1}
              </span>
              <h3 className="font-display mt-6 text-xl leading-snug font-bold text-ink">
                {schritt.titel}
              </h3>
              <p className="mt-3 max-w-[62ch] text-base text-muted">
                {schritt.text}
              </p>
            </li>
          ))}
        </Erscheinen>
      </div>
    </section>
  );
}
