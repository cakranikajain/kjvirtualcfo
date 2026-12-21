import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import founderImg from "@/assets/founder.jpg";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHead } from "@/components/site/Section";
import { processSteps } from "@/components/site/data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About CA Kranika Jain — Founder | KJ Virtual CFO" },
      {
        name: "description",
        content:
          "CA Kranika Jain brings 7+ years of corporate finance experience and 500+ business consultations, bringing Fortune 500 financial systems to SMEs and startups.",
      },
      { property: "og:title", content: "About CA Kranika Jain — Founder" },
      {
        property: "og:description",
        content:
          "Chartered Accountant, Company Secretary and MBA (FA) on a mission to democratize premium financial consulting for growing businesses.",
      },
    ],
  }),
  component: AboutPage,
});

const credentials = [
  { big: "7+ Years Exp.", small: "Corporate Finance" },
  { big: "500+ Businesses", small: "Successfully consulted" },
  { big: "CA · CS · MBA (FA)", small: "NMIMS — professional qualifications" },
];

function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-emerald-deep px-5 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 hairline-grid opacity-70" />
        <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="absolute -inset-3 rounded-sm border border-gold/25" />
            <img
              src={founderImg}
              alt="CA Kranika Jain, Founder and Principal Consultant"
              width={1024}
              height={1280}
              className="relative w-full rounded-sm object-cover"
            />
          </div>
          <div>
            <p className="eyebrow text-gold">Founder &amp; Principal Consultant</p>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] text-on-emerald md:text-6xl">
              CA Kranika Jain
            </h1>
            <p className="mt-7 text-lg leading-relaxed text-on-emerald-muted">
              With over 7 years of experience as a Chartered Accountant, I&apos;ve seen countless
              businesses struggle not because of their product, but because of poor financial
              systems and weak leadership structure.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-on-emerald-muted">
              My mission is to democratize premium financial consulting — bringing Fortune 500 level
              systems and Virtual CFO and Virtual CEO leadership to growing SMEs and startups.
            </p>
            <dl className="mt-10 grid gap-6 border-t border-gold/20 pt-8 sm:grid-cols-3">
              {credentials.map((c) => (
                <div key={c.big}>
                  <dt className="font-display text-lg font-extrabold leading-tight text-gold">
                    {c.big}
                  </dt>
                  <dd className="mt-1.5 text-xs leading-snug text-on-emerald-muted">{c.small}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Section tone="cream">
        <SectionHead eyebrow="How We Work" title="A structured approach to transformation" />
        <ol className="mt-14 grid gap-10 md:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 80}>
              <span
                className="font-display text-6xl font-extrabold text-transparent md:text-7xl"
                style={{ WebkitTextStroke: "1px var(--emerald-mid)" }}
              >
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="emerald" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hairline-grid opacity-60" />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl font-extrabold leading-tight text-on-emerald md:text-4xl">
            Let&apos;s look at your numbers together
          </h2>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-gold px-8 py-4 font-display text-sm font-bold tracking-wide text-emerald-deep transition-colors hover:bg-gold-soft"
          >
            Book Free Consultation <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
