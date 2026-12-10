"use client";

import { useSendEmailMagicLink } from "@convex-dev/auth/methods/email-magic-link/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";

export function AnmeldeFormular() {
  const { sendMagicLink, pending } = useSendEmailMagicLink(api.auth);
  const [email, setEmail] = useState("");
  const [fehler, setFehler] = useState<string | null>(null);
  const [gesendetAn, setGesendetAn] = useState<string | null>(null);

  if (gesendetAn !== null) {
    return (
      <div role="status" className="space-y-4">
        <h2>Schau in dein Postfach</h2>
        <p>
          Wir haben einen Anmelde-Link an <strong>{gesendetAn}</strong> geschickt. Er gilt 10
          Minuten und nur einmal.
        </p>
        <p>
          Öffne den Link in <strong>diesem Browser</strong>. Aus Sicherheitsgründen funktioniert er
          nur dort, wo du ihn angefordert hast.
        </p>
        <Button type="button" onClick={() => setGesendetAn(null)}>
          Andere Adresse verwenden
        </Button>
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setFehler(null);
        const ergebnis = await sendMagicLink({ email });
        if (ergebnis.success) {
          setGesendetAn(email);
          return;
        }
        setFehler(
          (() => {
            switch (ergebnis.userError.error) {
              case "INVALID_EMAIL":
                return "Diese E-Mail-Adresse sieht nicht richtig aus.";
              case "RATE_LIMITED":
                return `Zu viele Versuche. Versuch es in ${Math.ceil(ergebnis.userError.retryAfterMs / 60_000)} Minuten nochmal.`;
              default:
                return "Das hat nicht geklappt. Bitte versuch es nochmal.";
            }
          })(),
        );
      }}
    >
      <label htmlFor="email" className="block font-semibold">
        E-Mail-Adresse
      </label>
      <input
        id="email"
        name="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
        required
        disabled={pending}
        className="min-h-12 w-full rounded-xl border border-ink/30 bg-white px-4 text-base"
      />
      {fehler ? (
        <p role="alert" className="font-semibold">
          {fehler}
        </p>
      ) : null}
      <Button type="submit" disabled={pending}>
        {pending ? "Wird gesendet …" : "Link per E-Mail schicken"}
      </Button>
    </form>
  );
}
