"use client";

// Die eine Bewegung der Seite (docs/DESIGN-LANDING.md, Teil 2, Punkt 4):
// Die Schritte erscheinen nacheinander, sobald die Liste zu 30 % sichtbar ist. Nur einmal.
// Ohne JavaScript und bei "Bewegung reduzieren" steht alles sofort da.
import { useEffect, useRef, type ReactNode } from "react";

export function Erscheinen({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const liste = ref.current;
    if (!liste) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    liste.dataset.anim = "start";
    const beobachter = new IntersectionObserver(
      (eintraege) => {
        if (eintraege.some((e) => e.isIntersecting)) {
          liste.dataset.anim = "laeuft";
          beobachter.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    beobachter.observe(liste);

    return () => beobachter.disconnect();
  }, []);

  return (
    <ol ref={ref} className={className}>
      {children}
    </ol>
  );
}
