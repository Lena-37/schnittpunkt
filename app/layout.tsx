import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteUrl } from "@/lib/site";
import { Fuss } from "./_components/fuss";

// Schriften selbst gehostet (keine Anfrage an Google), siehe docs/DESIGN.md
const sora = localFont({
  src: "./fonts/sora-700.woff2",
  weight: "700",
  variable: "--font-sora",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "./fonts/inter-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/inter-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Schnittpunkt: Terminbuchung für Friseurinnen",
  description:
    "Schnittpunkt ist ein Übungsprojekt: Terminbuchung für Friseurinnen, die allein im Salon stehen. Noch in Arbeit, buchen kann man noch nicht.",
  alternates: { canonical: "/" },
  // Bestätigung der Inhaberschaft für die Google Search Console (öffentlich, kein Geheimnis).
  // Nicht entfernen, sonst verliert die Search Console die Bestätigung.
  verification: { google: "xFr9M-lRgb4T4nbfT6zH-wF_7XNkuUsvDe7CabgYgE8" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${sora.variable} ${inter.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <div className="flex-1">{children}</div>
        {/* Fußzeile mit Impressum und Datenschutz auf jeder Seite, auch nach einem späteren Login */}
        <Fuss />
      </body>
    </html>
  );
}
