// Kündigung ohne Anmeldung (Kündigungsbutton, § 312k BGB). Öffentlich erreichbar, Seite: /kuendigen.
// Regeln:
// - Die Anfrage wird nur GEMERKT und bestätigt, sie kündigt NICHT automatisch: ohne Anmeldung kann niemand
//   beweisen, dass er der Vertragspartner ist. Lena prüft die Anfrage und beendet das Abo bei Stripe.
// - Die Antwort ist immer gleich, egal ob es den Salon gibt (nichts über fremde Salons verraten).
// - Eingang wird sofort per E-Mail bestätigt (mit Datum und Uhrzeit), Lena bekommt eine Meldung.
// - Schutz vor Missbrauch: höchstens 2 Anfragen pro E-Mail-Adresse und 30 insgesamt pro Stunde.
import { Resend } from "@convex-dev/resend";
import { ConvexError, v } from "convex/values";
import { components } from "./_generated/api";
import { env, mutation } from "./_generated/server";

// Die Adresse steht auch im Impressum.
const LENA = "Lena.Stautmeister-Glowienka@gmx.net";
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
const STUNDE = 60 * 60 * 1000;

const resend = new Resend(components.resend, { testMode: false });

function maskiert(text: string) {
  return text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export const anfragen = mutation({
  args: { name: v.string(), email: v.string(), salon: v.string() },
  returns: v.object({ eingegangenAm: v.number() }),
  handler: async (ctx, args) => {
    const jetzt = Date.now();
    const name = args.name.trim();
    const email = args.email.trim().toLowerCase();
    const salon = args.salon.trim();
    if (name.length < 2 || name.length > 80) throw new ConvexError({ code: "NAME_UNGUELTIG" });
    if (email.length > 120 || !EMAIL.test(email)) throw new ConvexError({ code: "EMAIL_UNGUELTIG" });
    if (salon.length > 80) throw new ConvexError({ code: "SALON_UNGUELTIG" });

    const letzte = await ctx.db.query("kuendigungen").order("desc").take(100);
    const inDerStunde = letzte.filter((k) => k.eingegangenAm > jetzt - STUNDE);
    if (inDerStunde.length >= 30 || inDerStunde.filter((k) => k.email === email).length >= 2) {
      throw new ConvexError({ code: "ZU_VIEL_ANDRANG" });
    }

    await ctx.db.insert("kuendigungen", { name, email, salon, eingegangenAm: jetzt });

    const zeit = new Intl.DateTimeFormat("de-DE", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: "Europe/Berlin",
    }).format(new Date(jetzt));
    const von = `${env.SENDER_NAME ?? "Schnittpunkt"} <${env.SENDER_EMAIL}>`;

    await resend.sendEmail(ctx, {
      from: von,
      to: email,
      subject: "Deine Kündigung ist bei uns eingegangen",
      html:
        `<p>Hallo ${maskiert(name)},</p>` +
        `<p>deine Kündigung des Schnittpunkt Salon-Abos ist am <strong>${zeit} Uhr</strong> bei uns eingegangen.</p>` +
        `<p>Angegeben hast du: Name ${maskiert(name)}, E-Mail ${maskiert(email)}` +
        (salon ? `, Salon ${maskiert(salon)}` : "") +
        `.</p>` +
        `<p>Wir prüfen die Angaben und beenden das Abo zum Ende des bezahlten Monats. Wenn wir etwas klären müssen, melden wir uns. Du musst nichts weiter tun.</p>` +
        `<p>Schnittpunkt</p>`,
    });
    await resend.sendEmail(ctx, {
      from: von,
      to: LENA,
      subject: "Neue Kündigung über /kuendigen",
      html:
        `<p>Eingang: ${zeit} Uhr</p><p>Name: ${maskiert(name)}<br>E-Mail: ${maskiert(email)}<br>Salon: ${maskiert(salon || "(nicht angegeben)")}</p>` +
        `<p>Bitte prüfen und bei Stripe zum Periodenende kündigen.</p>`,
    });

    return { eingegangenAm: jetzt };
  },
});
