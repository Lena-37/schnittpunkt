import { Suspense, type ReactNode } from "react";
import { ConvexAuthNextjsServerProvider } from "@/lib/convexAuth";

// Nur die Konto-Seiten (Anmelden, Link-Seite, /app) hängen an Convex. Der Provider liest die
// Anmelde-Cookies und muss wegen Cache Components in einer Suspense-Grenze stehen.
export default function KontoLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <ConvexAuthNextjsServerProvider>{children}</ConvexAuthNextjsServerProvider>
    </Suspense>
  );
}
