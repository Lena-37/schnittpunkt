import { auth } from "@/lib/serverAuth";

// Anmelde-Route: leitet nur die in lib/serverAuth.ts erlaubten Funktionen an Convex weiter
// und legt den langlebigen Schlüssel in ein httpOnly-Cookie.
export const POST = auth.convexProxyHandler;
