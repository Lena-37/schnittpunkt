import type { Metadata } from "next";
import { Suspense } from "react";
import { Rechtsseite } from "../_components/rechtsseite";
import { Kuendigung } from "./kuendigung";

// Kündigungsbutton ohne Anmeldung (§ 312k BGB). Öffentlich, ohne Cookies.
export const metadata: Metadata = {
  title: "Verträge hier kündigen · Schnittpunkt",
  description: "Kündige dein Schnittpunkt Salon-Abo, auch ohne Anmeldung.",
  alternates: { canonical: "/kuendigen" },
};

export default function Kuendigen() {
  return (
    <Rechtsseite titel="Verträge hier kündigen">
      <Suspense fallback={<p role="status">Einen Moment …</p>}>
        <Kuendigung />
      </Suspense>
    </Rechtsseite>
  );
}
