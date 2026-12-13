// Fußzeile mit den Pflichtlinks. Keine Bewegung, keine Akzentfarbe.
import Link from "next/link";

export function Fuss() {
  return (
    <footer className="bg-bg pb-12">
      <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink/15 px-6 pt-6 text-base text-muted sm:px-8 lg:px-12">
        <p>Schnittpunkt ist ein Übungsprojekt.</p>
        <nav aria-label="Rechtliches" className="flex gap-x-6">
          <Link
            href="/impressum"
            className="inline-flex min-h-12 items-center text-ink underline underline-offset-4 hover:text-violet"
          >
            Impressum
          </Link>
          <Link
            href="/datenschutz"
            className="inline-flex min-h-12 items-center text-ink underline underline-offset-4 hover:text-violet"
          >
            Datenschutz
          </Link>
          <Link
            href="/agb"
            className="inline-flex min-h-12 items-center text-ink underline underline-offset-4 hover:text-violet"
          >
            AGB und Widerruf
          </Link>
          <Link
            href="/kuendigen"
            className="inline-flex min-h-12 items-center text-ink underline underline-offset-4 hover:text-violet"
          >
            Verträge hier kündigen
          </Link>
        </nav>
      </div>
    </footer>
  );
}
