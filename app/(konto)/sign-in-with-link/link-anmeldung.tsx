"use client";

import { useSignInWithEmailMagicLink } from "@convex-dev/auth/methods/email-magic-link/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { api } from "@/convex/_generated/api";

export function LinkAnmeldung() {
  const code = useSearchParams().get("code");
  if (code === null) {
    return <Fehler>Dieser Link ist unvollständig. Nimm den Link aus deiner E-Mail.</Fehler>;
  }
  return <MitCode emailCode={code} />;
}

function MitCode({ emailCode }: { emailCode: string }) {
  const zustand = useSignInWithEmailMagicLink(api.auth, { emailCode });
  const router = useRouter();

  useEffect(() => {
    if (zustand.status === "complete") router.replace("/app");
  }, [zustand.status, router]);

  if (zustand.status === "loading" || zustand.status === "complete") {
    return <p role="status">Du wirst angemeldet …</p>;
  }
  switch (zustand.userError.error) {
    case "MISSING_SECRET":
      return (
        <Fehler>
          Dieser Link funktioniert hier nicht. Aus Sicherheitsgründen geht er nur einmal und nur in
          dem Browser, in dem du ihn angefordert hast.
        </Fehler>
      );
    case "INVALID_CHALLENGE":
      return <Fehler>Dieser Link ist nicht mehr gültig. Er ist abgelaufen oder schon benutzt.</Fehler>;
    case "INCORRECT_CODE":
      return <Fehler>Das ist nicht der neueste Link. Öffne die neueste E-Mail von uns.</Fehler>;
    default:
      return <Fehler>Das hat nicht geklappt. Lade die Seite neu und versuch es nochmal.</Fehler>;
  }
}

function Fehler({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-4">
      <p role="alert" className="font-semibold">
        {children}
      </p>
      <p>
        <Link href="/anmelden">Neuen Link anfordern</Link>
      </p>
    </div>
  );
}
