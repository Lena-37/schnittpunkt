// Anmeldung auf dem Next.js-Server (Convex Auth, siehe docs/SICHERHEIT.md).
// Anmelden, Sitzung erneuern und Abmelden laufen über unseren Server, nicht direkt im Browser:
// der langlebige Schlüssel liegt in einem httpOnly-Cookie und erreicht nie JavaScript.
import { setupConvexAuthServer } from "@convex-dev/auth/ssr";
import { api } from "@/convex/_generated/api";

export const auth = setupConvexAuthServer({
  convexUrl: process.env.NEXT_PUBLIC_CONVEX_URL!,
  refreshSession: api.auth.refreshSession,
  signOut: api.auth.signOut,
  // Jede Funktion, die eine Sitzung erzeugt, muss hier stehen. Die Route lehnt alles andere ab.
  signIn: [api.auth.signInWithEmailMagicLink],
  // Nur über HTTPS im Produktivbetrieb, lokal (http) geht es auch ohne.
  cookieOptions: { secure: process.env.NODE_ENV === "production" },
});
