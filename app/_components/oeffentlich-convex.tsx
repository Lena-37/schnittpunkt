"use client";

import { ConvexProvider, ConvexReactClient } from "convex/react";
import { useState, type ReactNode } from "react";

// Eigene Verbindung zu Convex für öffentliche Seiten (Buchen, Termin verschieben), ohne Anmeldung
// und ohne Cookies. Entsteht erst im Browser.
export function OeffentlichConvex({ children }: { children: ReactNode }) {
  const [client] = useState(() => new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!));
  return <ConvexProvider client={client}>{children}</ConvexProvider>;
}
