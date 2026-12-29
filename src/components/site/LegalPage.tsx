import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/site/Section";

export type LegalSection = {
  id: string;
  title: string;
  paras: string[];
  bullets?: string[];
};

type LegalPageProps = {
  title: string;
  intro: string;
  summary: { label: string; body: string }[];
  sections: LegalSection[];
};

export function LegalPage({ title, intro, summary, sections }: LegalPageProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-emerald-deep px-5 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 hairline-grid opacity-70" />
        <div className="relative mx-auto max-w-6xl">
          <p className="eyebrow text-gold">KJ Virtual CFO</p>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.05] text-on-emerald md:text-6xl">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-on-emerald-muted">{intro}</p>

          <div className="mt-14 grid gap-px border border-gold/20 bg-gold/20 sm:grid-cols-3">
            {summary.map((item) => (
              <div key={item.label} className="bg-emerald-deep p-6">
                <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-gold">
                  {item.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-on-emerald-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section tone="cream">
        <div className="grid gap-14 lg:grid-cols-[15rem_1fr]">
          <nav aria-label="Page sections" className="self-start lg:sticky lg:top-28">
            <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-gold">
              On this page
            </p>
            <ul className="mt-5 space-y-2.5 border-l border-border pl-5">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-emerald-mid"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="max-w-2xl">
            {sections.map((section, i) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-28 border-t border-border pt-10 first:border-t-0 first:pt-0"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-sm font-bold text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-xl font-extrabold text-foreground md:text-2xl">
                    {section.title}
                  </h2>
                </div>
                {section.paras.map((para) => (
                  <p key={para} className="mt-4 leading-relaxed text-muted-foreground">
                    {para}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-5 space-y-2.5 border-l-2 border-gold/50 pl-6">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="text-sm leading-relaxed text-foreground">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="emerald" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hairline-grid opacity-60" />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl font-extrabold leading-tight text-on-emerald md:text-4xl">
            Something not covered here? Ask us directly
          </h2>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-gold px-8 py-4 font-display text-sm font-bold tracking-wide text-emerald-deep transition-colors hover:bg-gold-soft"
          >
            Contact us <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
