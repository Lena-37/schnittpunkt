// Anmeldung per E-Mail-Link (kein Passwort), siehe docs/SPEC.md.
// Der Link öffnet die Seite /sign-in-with-link (kommt in Schritt D).
import { components, internal } from "./_generated/api";
import { env } from "./_generated/server";
import { setupConvexAuth } from "@convex-dev/auth/server";
import { setupEmailMagicLink } from "@convex-dev/auth/methods/email-magic-link/server";

// Die Adresse der Seite, auf die der Link in der Mail zeigt (in den Convex-Einstellungen gesetzt).
const SITE_URL = env.SITE_URL ?? "http://localhost:3000";

const auth = setupConvexAuth({ component: components.auth });
export const { signOut, refreshSession, isAuthenticated } = auth;

export const { sendEmailMagicLink, signInWithEmailMagicLink } = setupEmailMagicLink(auth, {
  component: components.authEmail,
  emailSender: {
    kind: "resend",
    sendEmail: components.resend.lib.sendEmail,
    apiKey: env.RESEND_API_KEY,
    from: `${env.SENDER_NAME ?? "Schnittpunkt"} <${env.SENDER_EMAIL}>`,
  },
  url: `${SITE_URL}/sign-in-with-link`,
}).attachUserCallbacks({
  createUser: internal.users.createUser,
});
