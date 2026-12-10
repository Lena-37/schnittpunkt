"use client";

import { useAuthActions } from "@convex-dev/auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function AbmeldenKnopf() {
  const { signOut } = useAuthActions();
  const router = useRouter();
  return (
    <Button
      type="button"
      onClick={async () => {
        await signOut();
        router.push("/");
      }}
    >
      Abmelden
    </Button>
  );
}
