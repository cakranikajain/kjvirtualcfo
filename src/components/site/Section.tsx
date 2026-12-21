import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Section({
  children,
  className,
  tone = "cream",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "cream" | "emerald" | "creamDeep";
  id?: string;
}) {
  const tones = {
    cream: "bg-cream text-foreground",
    creamDeep: "bg-cream-deep text-foreground",
    emerald: "bg-emerald-deep text-on-emerald",
  } as const;

  return (
    <section id={id} className={cn("px-5 py-20 md:py-28", tones[tone], className)}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  tone = "dark",
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? <p className="eyebrow text-gold">{eyebrow}</p> : null}
      <h2
        className={cn(
          "mt-3 text-3xl font-extrabold leading-[1.1] md:text-5xl",
          tone === "light" ? "text-on-emerald" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed md:text-lg",
            tone === "light" ? "text-on-emerald-muted" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
