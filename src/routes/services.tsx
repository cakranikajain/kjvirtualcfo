import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHead } from "@/components/site/Section";
import { processSteps, services } from "@/components/site/data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Virtual CFO & Virtual CEO | KJ Virtual CFO" },
      {
        name: "description",
        content:
          "Virtual CFO and Virtual CEO services for SMEs and growing startups: financial leadership and operational leadership on a retainer.",
      },
      { property: "og:title", content: "Services — Virtual CFO & Virtual CEO" },
      {
        property: "og:description",
        content:
          "Two retainer services that make a business scalable: Virtual CFO for the numbers, Virtual CEO for execution.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-emerald-deep px-5 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 hairline-grid opacity-70" />
        <div className="relative mx-auto max-w-6xl">
          <p className="eyebrow text-gold">Our Core Expertise</p>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.05] text-on-emerald md:text-6xl">
            Everything a growing business needs from a finance function
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-on-emerald-muted">
            Two retainer services, delivered as installed systems rather than advice decks.
          </p>
        </div>
      </section>

      <Section tone="cream">
        <div className="space-y-px border border-border bg-border">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 40} className="bg-card">
              <div id={service.slug} className="grid scroll-mt-24 gap-8 p-8 md:grid-cols-[1fr_1fr] md:p-12">
                <div>
                  <div className="flex items-center gap-4">
                    <service.icon className="size-8 text-emerald-mid" strokeWidth={1.5} />
                    <span className="font-display text-sm font-bold text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="mt-5 text-2xl font-extrabold text-foreground md:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{service.long}</p>
                </div>
                <ul className="space-y-3 self-center border-l-2 border-gold/50 pl-6">
                  {service.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-mid" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="emerald">
        <SectionHead
          eyebrow="How We Work"
          title="A structured approach to business transformation"
          tone="light"
        />
        <ol className="mt-14 grid gap-10 md:grid-cols-4">
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 80}>
              <span
                className="font-display text-6xl font-extrabold text-transparent md:text-7xl"
                style={{ WebkitTextStroke: "1px var(--gold)" }}
              >
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-on-emerald">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-on-emerald-muted">{step.body}</p>
            </Reveal>
          ))}
        </ol>
        <div className="mt-14">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-8 py-4 font-display text-sm font-bold tracking-wide text-emerald-deep transition-colors hover:bg-gold-soft"
          >
            Book Free Consultation <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
