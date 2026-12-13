"use client";

import { useMutation } from "convex/react";
import { ConvexError } from "convex/values";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import { OeffentlichConvex } from "../_components/oeffentlich-convex";

const FEHLERTEXTE: Record<string, string> = {
  NAME_UNGUELTIG: "Bitte gib deinen Namen an (2 bis 80 Zeichen).",
  EMAIL_UNGUELTIG: "Bitte gib eine gültige E-Mail-Adresse an.",
  SALON_UNGUELTIG: "Die Angabe zum Salon ist zu lang (höchstens 80 Zeichen).",
  ZU_VIEL_ANDRANG:
    "Für diese Adresse gibt es schon eine Anfrage. Bitte schreib uns direkt an Lena.Stautmeister-Glowienka@gmx.net.",
};

const feld = "min-h-12 w-full rounded-xl border border-ink/30 bg-white px-4 text-base";

export function Kuendigung() {
  return (
    <OeffentlichConvex>
      <Formular />
    </OeffentlichConvex>
  );
}

function Formular() {
  const anfragen = useMutation(api.kuendigung.anfragen);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [salon, setSalon] = useState("");
  const [fehler, setFehler] = useState<string | null>(null);
  const [sendet, setSendet] = useState(false);
  const [eingang, setEingang] = useState<number | null>(null);

  if (eingang !== null) {
    const zeit = new Intl.DateTimeFormat("de-DE", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Europe/Berlin",
    }).format(new Date(eingang));
    return (
      <div role="status" className="space-y-3 rounded-2xl bg-white p-4">
        <p className="font-semibold">Deine Kündigung ist am {zeit} Uhr bei uns eingegangen.</p>
        <p>
          Wir haben dir eine Bestätigung per E-Mail an {email.trim().toLowerCase()} geschickt. Das
          Abo endet nach unserer Prüfung zum Ende des bezahlten Monats.
        </p>
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setFehler(null);
        setSendet(true);
        try {
          const antwort = await anfragen({ name, email, salon });
          setEingang(antwort.eingegangenAm);
        } catch (err) {
          const code = err instanceof ConvexError && typeof err.data?.code === "string" ? err.data.code : "";
          setFehler(FEHLERTEXTE[code] ?? "Das hat nicht geklappt. Bitte versuch es nochmal.");
        } finally {
          setSendet(false);
        }
      }}
    >
      <p>
        Hier kannst du das Salon-Abo von Schnittpunkt kündigen, ohne dich anzumelden. Gib an, wer du
        bist, dann bestätigen wir dir den Eingang sofort per E-Mail.
      </p>
      <label className="block space-y-1">
        <span className="font-semibold">Dein Name</span>
        <input className={feld} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
      </label>
      <label className="block space-y-1">
        <span className="font-semibold">E-Mail-Adresse, mit der du dich anmeldest</span>
        <input
          className={feld}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
      </label>
      <label className="block space-y-1">
        <span className="font-semibold">Dein Salon (Kürzel oder Name, wenn du es weißt)</span>
        <input className={feld} value={salon} onChange={(e) => setSalon(e.target.value)} />
      </label>
      <p>Vertrag: Salon-Abo von Schnittpunkt. Es endet zum Ende des bezahlten Monats.</p>
      {fehler ? (
        <p role="alert" className="font-semibold">
          {fehler}
        </p>
      ) : null}
      <Button type="submit" disabled={sendet}>
        {sendet ? "Einen Moment …" : "Jetzt kündigen"}
      </Button>
    </form>
  );
}
