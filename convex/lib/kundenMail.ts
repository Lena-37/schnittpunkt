// F7/F8: Mails an die Kundin (gebucht, verschoben, abgesagt).
// Regeln:
// - Nur wenn der Schalter KUNDEN_MAILS = "an" in den Convex-Einstellungen steht. Standard: AUS, weil der
//   Test-Absender von Resend (onboarding@resend.dev) nur an die eigene Adresse zustellen darf. Einschalten
//   erst mit eigener Absender-Domain bei Resend UND ergänzter Datenschutzerklärung (docs/TASKS.md).
// - Nur wenn die Kundin eine E-Mail-Adresse angegeben hat (bei Telefonnummer: keine Mail).
// - Der Versand läuft über die Resend-Komponente in einer Warteschlange: Scheitert er, bleibt die Buchung
//   trotzdem gespeichert.
// - Alles, was Nutzerinnen eingegeben haben, wird für HTML maskiert.
import { Resend } from "@convex-dev/resend";
import { components } from "../_generated/api";
import { env } from "../_generated/server";
import type { MutationCtx } from "../_generated/server";

const resend = new Resend(components.resend, { testMode: false });
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;

export type MailArt = "gebucht" | "verschoben" | "abgesagt_kundin" | "abgesagt_salon";

function maskiert(text: string) {
  return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function wann(startsAt: number, endsAt: number) {
  const tag = new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Berlin",
  }).format(new Date(startsAt));
  const uhr = new Intl.DateTimeFormat("de-DE", { timeStyle: "short", timeZone: "Europe/Berlin" });
  return `${tag}, ${uhr.format(new Date(startsAt))} bis ${uhr.format(new Date(endsAt))} Uhr`;
}

const BETREFF: Record<MailArt, string> = {
  gebucht: "Dein Termin ist gebucht",
  verschoben: "Dein Termin ist verschoben",
  abgesagt_kundin: "Dein Termin ist abgesagt",
  abgesagt_salon: "Dein Termin wurde vom Salon abgesagt",
};

const EINLEITUNG: Record<MailArt, string> = {
  gebucht: "dein Termin ist gebucht:",
  verschoben: "du hast deinen Termin verschoben. Er ist jetzt:",
  abgesagt_kundin: "du hast diesen Termin abgesagt:",
  abgesagt_salon: "der Salon hat diesen Termin leider abgesagt:",
};

// Ob eine Mail an diesen Kontakt rausgehen würde (für Tests und die Doku).
export function kundenMailAktiv(kontakt: string) {
  return env.KUNDEN_MAILS === "an" && EMAIL.test(kontakt.trim());
}

export async function kundenMail(
  ctx: MutationCtx,
  art: MailArt,
  daten: {
    kontakt: string;
    name: string;
    salon: { name: string; address: string; phone?: string };
    leistung: string;
    startsAt: number;
    endsAt: number;
    schluessel: string;
  },
) {
  if (!kundenMailAktiv(daten.kontakt)) return;

  const abgesagt = art === "abgesagt_kundin" || art === "abgesagt_salon";
  const telefon = daten.salon.phone ? `<br>Telefon: ${maskiert(daten.salon.phone)}` : "";
  const link =
    !abgesagt && env.SITE_URL
      ? `<p>Hier kannst du den Termin ansehen, verschieben oder absagen (bis 24 Stunden vorher):<br>` +
        `<a href="${env.SITE_URL}/termin/${daten.schluessel}">${env.SITE_URL}/termin/${daten.schluessel}</a></p>` +
        `<p>Bitte gib diesen Link nicht weiter.</p>`
      : "";
  const nochmal =
    art === "abgesagt_salon" ? "<p>Wenn du einen neuen Termin möchtest, buch gern neu oder ruf im Salon an.</p>" : "";

  await resend.sendEmail(ctx, {
    from: `${env.SENDER_NAME ?? "Schnittpunkt"} <${env.SENDER_EMAIL}>`,
    to: daten.kontakt.trim(),
    subject: `${BETREFF[art]} (${daten.salon.name})`,
    html:
      `<p>Hallo ${maskiert(daten.name)},</p>` +
      `<p>${EINLEITUNG[art]}</p>` +
      `<p><strong>${maskiert(daten.leistung)}</strong><br>${wann(daten.startsAt, daten.endsAt)}</p>` +
      `<p>${maskiert(daten.salon.name)}<br>${maskiert(daten.salon.address)}${telefon}</p>` +
      link +
      nochmal +
      `<p>Viele Grüße<br>${maskiert(daten.salon.name)}</p>`,
  });
}
