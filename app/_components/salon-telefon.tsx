// Telefonnummer des Salons als Link zum Antippen (öffnet am Handy direkt den Anruf).
import { telLink } from "@/convex/lib/telefon";

export function SalonTelefon({ telefon }: { telefon: string | null }) {
  if (telefon === null) return null;
  return (
    <a href={telLink(telefon)} className="font-semibold underline underline-offset-4">
      {telefon}
    </a>
  );
}
