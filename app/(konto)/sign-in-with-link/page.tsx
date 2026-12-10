import type { Metadata } from "next";
import { Suspense } from "react";
import { Rechtsseite } from "../../_components/rechtsseite";
import { LinkAnmeldung } from "./link-anmeldung";

export const metadata: Metadata = {
  title: "Anmeldung · Schnittpunkt",
  robots: { index: false, follow: false },
};

// Diese Seite öffnet der Link aus der E-Mail. Sie darf keine Anmeldung voraussetzen.
export default function SignInWithLink() {
  return (
    <Rechtsseite titel="Anmeldung">
      <Suspense fallback={<p>Einen Moment …</p>}>
        <LinkAnmeldung />
      </Suspense>
    </Rechtsseite>
  );
}
