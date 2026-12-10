// Läuft vor den Konto-Seiten: erneuert die Sitzung und schickt Abgemeldete weg von /app.
// Die öffentlichen Seiten (Startseite, Impressum, Datenschutz) laufen NICHT hier durch,
// damit dort weder Cookies noch eine Verbindung zu Convex entstehen.
import { convexAuthNextjsProxy, nextjsProxyRedirect } from "@/lib/convexAuth";

export default convexAuthNextjsProxy(async (request, { isAuthenticated }) => {
  const pfad = request.nextUrl.pathname;
  const angemeldet = await isAuthenticated();
  if (pfad.startsWith("/app") && !angemeldet) {
    return nextjsProxyRedirect(request, "/anmelden");
  }
  if (pfad === "/anmelden" && angemeldet) {
    return nextjsProxyRedirect(request, "/app");
  }
});

export const config = {
  // Nur die Seiten, die die Anmeldung brauchen. /auth/* setzt seine Cookies selbst.
  matcher: ["/app/:path*", "/anmelden"],
};
