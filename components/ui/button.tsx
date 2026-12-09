// Baustein: Button aus shadcn/ui (MIT, https://ui.shadcn.com/docs/components/button).
// Angepasst an docs/DESIGN.md und docs/DESIGN-LANDING.md: 48 px hoch, ganz rund,
// Pink nur beim Hauptknopf, Fokusring kommt aus globals.css. Lädt nichts von fremden Servern.
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold whitespace-nowrap transition-[filter,background-color] duration-150 motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Hauptknopf: genau einer pro Bildschirmbereich
        default: "bg-accent text-accent-ink hover:brightness-110",
        // Zweitknopf: Umriss, ohne Pink
        secondary:
          "border-2 border-ink/30 bg-transparent text-ink hover:bg-ink/5",
        // Textlink im Knopf-Stil
        link: "min-h-12 px-2 text-ink underline underline-offset-4 hover:text-violet",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      className={cn(buttonVariants({ variant, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
