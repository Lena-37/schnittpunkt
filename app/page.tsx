import { Hero } from "./_components/hero";
import { SoGehts } from "./_components/so-gehts";
import { Fuss } from "./_components/fuss";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <SoGehts />
      </main>
      <Fuss />
    </>
  );
}
