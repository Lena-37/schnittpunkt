// Sagt dem Convex-Projekt, dass es die Anmelde-Schlüssel von Convex Auth akzeptiert.
// Das Projekt signiert sie mit seinem eigenen Schlüssel, es gibt hier nichts Geheimes zu setzen.
import type { AuthConfig } from "convex/server";
import { convexAuthProvider } from "@convex-dev/auth/server";

export default {
  providers: [convexAuthProvider()],
} satisfies AuthConfig;
