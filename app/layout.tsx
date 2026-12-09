import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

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
  title: "Schnittpunkt: Kundinnen buchen selbst, du schneidest",
  description:
    "Schnittpunkt ist eine Beispiel-App für Friseurinnen, die allein im Salon stehen: Leistungen eintragen, Link teilen, Buchungen erscheinen sofort im Kalender.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${sora.variable} ${inter.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">{children}</body>
    </html>
  );
}
