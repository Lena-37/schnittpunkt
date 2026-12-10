import { Hero } from "./_components/hero";
import { SoGehts } from "./_components/so-gehts";

// Die Fußzeile mit Impressum und Datenschutz steht im Layout und gilt für jede Seite.
export default function Home() {
  return (
    <main>
      <Hero />
      <SoGehts />
    </main>
  );
}
