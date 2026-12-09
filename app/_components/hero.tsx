// Hero der Landingpage, Richtung A "ruhig und edel" (docs/LANDING.md, docs/DESIGN-LANDING.md).
// Alle Texte stammen aus docs/LANDING.md. Keine Bewegung im Hero.
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="hero-glass" aria-labelledby="hero-title">
      <div className="mx-auto flex min-h-[85svh] w-full max-w-[1120px] flex-col px-6 pt-6 sm:px-8 lg:px-12">
        <Link
          href="/"
          aria-label="Schnittpunkt, Startseite"
          className="font-display self-start text-xl leading-none font-bold tracking-tight text-ink"
        >
          Schnittpunkt
          <span
            aria-hidden="true"
            className="ml-[0.12em] inline-block size-[0.32em] rounded-full bg-accent"
          />
        </Link>

        <div className="flex flex-1 flex-col lg:flex-row lg:items-center lg:gap-16">
          <div className="flex flex-col justify-center pt-12 pb-10 lg:flex-1 lg:py-16">
            <p className="text-base text-muted">
              Für Friseurinnen, die allein im Salon stehen.
            </p>

            <h1
              id="hero-title"
              className="font-display mt-4 max-w-[18ch] text-[clamp(2.5rem,9vw,5.5rem)] leading-[1.05] font-bold text-balance text-ink"
            >
              Dein Telefon darf klingeln, wenn du es willst.
            </h1>

            <p className="mt-6 max-w-[24ch] text-xl leading-snug text-muted">
              Kundinnen buchen selbst, du schneidest.
            </p>

            {/* Der Beispielsalon (Demo-Buchung, F5) existiert noch nicht. Sobald er läuft:
                Knopf wieder "Beispielsalon ausprobieren" mit Ziel /beispielsalon und den Hinweis entfernen. */}
            <Button asChild className="mt-8 self-start">
              <a href="#so-gehts">So geht’s ansehen</a>
            </Button>

            <p className="mt-6 max-w-[36ch] text-base text-muted">
              Noch in Arbeit: ein Übungsprojekt, buchen kann man noch nicht.
            </p>
          </div>

          {/* Platz für ein echtes Bild der App. Am Handy unten angeschnitten, ab 1024 px ganz. */}
          <div className="relative mt-auto h-[200px] w-[min(70%,240px)] self-center overflow-hidden lg:mt-0 lg:h-auto lg:w-[320px] lg:shrink-0">
            <div
              role="img"
              aria-label="Platz für ein Bild der App"
              className="flex aspect-[9/12] flex-col items-center justify-center gap-4 rounded-t-[28px] border-2 border-dashed border-ink/30 bg-surface/55 p-5 text-center text-sm font-semibold text-muted lg:rounded-[28px]"
            >
              <span aria-hidden="true" className="h-2.5 w-[70%] rounded-full bg-current opacity-35" />
              <span aria-hidden="true" className="h-2.5 w-[52%] rounded-full bg-current opacity-35" />
              <span aria-hidden="true" className="h-2.5 w-[62%] rounded-full bg-current opacity-35" />
              Platz für ein Bild der App
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
