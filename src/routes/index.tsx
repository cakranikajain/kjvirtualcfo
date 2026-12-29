import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, GraduationCap, Rocket, Sparkles, Wrench } from "lucide-react";

import founderImg from "@/assets/founder.jpg";
import dashboardImg from "@/assets/dashboard.jpg";
import { Reveal } from "@/components/site/Reveal";
import { Section, SectionHead } from "@/components/site/Section";
import { processSteps, services } from "@/components/site/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KJ Virtual CFO — Virtual CFO & Virtual CEO Services" },
      {
        name: "description",
        content:
          "Chartered Accountant led Virtual CFO and Virtual CEO services helping SMEs and startups improve cash flow and scale profitably.",
      },
      { property: "og:title", content: "KJ Virtual CFO — Virtual CFO & Virtual CEO Services" },
      {
        property: "og:description",
        content:
          "Financial and operational leadership on a retainer, with Fortune 500 level systems built for growing businesses.",
      },
    ],
  }),
  component: Home,
});

const whyUs = [
  {
    icon: GraduationCap,
    title: "Expert Mentorship",
    body: "Direct guidance from seasoned Chartered Accountants.",
  },
  {
    icon: Wrench,
    title: "100% Practical",
    body: "Implementable strategies, not just theory.",
  },
  {
    icon: Rocket,
    title: "Focus on Growth",
    body: "Systems designed explicitly to scale revenue.",
  },
  {
    icon: Sparkles,
    title: "Proven Frameworks",
    body: "Tested methodologies used by top corporations.",
  },
];

const testimonials = [
  {
    quote:
      "KJ Virtual CFO completely transformed how we handle our finances. Their Virtual CFO service identified leaks we didn't even know existed.",
    name: "Desai Manufacturing",
    result: "Zero Cash Flow Stress",
  },
  {
    quote:
      "Our Virtual CFO gave us visibility for the first time. We now close our month in four days instead of three weeks.",
    name: "Anvi Retail Group",
    result: "Month close cut by 70%",
  },
  {
    quote:
      "Receivables used to sit for 90 days. With a Virtual CFO owning cash flow we collect in under 40 and fund growth from our own cash.",
    name: "Suryan Tech Services",
    result: "Collections down to 38 days",
  },
];

const painPoints = [
  "Sales are up. Cash is somehow down.",
  "You approve every payment, chase every invoice, and still can't sleep.",
  "Your accountant tells you what happened. Nobody tells you what to do next.",
  "You're the bottleneck in every single decision.",
];

const faqs = [
  {
    q: "How is this different from my accountant?",
    a: "An accountant records what already happened. A Virtual CFO plans your cash, tracks your numbers every month and tells you what to do next.",
  },
  {
    q: "Do I need a full-time hire?",
    a: "No. Both the Virtual CFO and the Virtual CEO work on a retainer, so you get senior leadership without a full-time salary.",
  },
  {
    q: "Will it work with my existing software and team?",
    a: "Yes. We start from how your business runs today and build systems around your people and tools.",
  },
  {
    q: "What's the first step?",
    a: "A free consultation. We look at where your cash is stuck and tell you honestly whether and how we can help.",
  },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-emerald-deep">
        <div className="pointer-events-none absolute inset-0 hairline-grid opacity-70" />
        <div className="pointer-events-none absolute -left-40 top-1/3 size-[32rem] rounded-full bg-emerald-mid/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-14 px-5 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="eyebrow text-gold">Chartered Accountant &amp; Business Consulting</p>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.03] text-on-emerald md:text-6xl lg:text-[4.25rem]">
              Your business is &ldquo;profitable.&rdquo;
              <br />
              <span className="text-gold">So why is your bank account empty?</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-on-emerald-muted md:text-lg">
              500+ businesses consulted. A Chartered Accountant-led Virtual CFO and Virtual CEO
              fixes your cash flow, your control and your execution, so you stop firefighting and
              start scaling. You&rsquo;re next.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3.5 font-display text-sm font-bold tracking-wide text-emerald-deep transition-colors hover:bg-gold-soft"
              >
                Book My Free Cash Check <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-sm border border-gold/40 px-7 py-3.5 font-display text-sm font-bold tracking-wide text-on-emerald transition-colors hover:border-gold hover:text-gold"
              >
                Show Me How It Works
              </Link>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-gold/20 pt-8">
              {[
                ["7+", "Years experience"],
                ["500+", "Businesses consulted"],
                ["CA, CS", "MBA (FA), NMIMS"],
              ].map(([big, small]) => (
                <div key={small}>
                  <dt className="font-display text-2xl font-extrabold text-gold md:text-3xl">
                    {big}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-on-emerald-muted">{small}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-3 rounded-sm border border-gold/25" />
            <img
              src={founderImg}
              alt="CA Kranika Jain, Founder and Principal Consultant at KJ Virtual CFO"
              width={1024}
              height={1280}
              className="relative w-full rounded-sm object-cover"
            />
            <div className="absolute -bottom-5 left-4 right-4 flex flex-wrap justify-center gap-2">
              {["Virtual CFO", "Virtual CEO"].map((chip) => (
                <span
                  key={chip}
                  className="rounded-sm border border-gold/30 bg-emerald-deep/90 px-3 py-1.5 font-display text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-gold backdrop-blur"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pain */}
      <Section tone="creamDeep">
        <SectionHead
          eyebrow="Sound Familiar?"
          title="If any of these sound like your Monday, keep reading."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {painPoints.map((line, i) => (
            <Reveal
              as="li"
              key={line}
              delay={i * 70}
              className="border-l-2 border-gold bg-card p-6 text-lg font-semibold leading-snug text-foreground"
            >
              {line}
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Why us */}
      <Section tone="cream">
        <SectionHead
          eyebrow="Why Choose Us"
          title="Financial systems built by practitioners, not theorists"
        />
        <div className="mt-14 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((item, i) => (
            <Reveal key={item.title} delay={i * 70} className="bg-card p-8">
              <item.icon className="size-7 text-emerald-mid" strokeWidth={1.5} />
              <h3 className="mt-6 text-lg font-bold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Virtual CFO band */}
      <Section tone="emerald">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHead
              eyebrow="Virtual CFO"
              title="Your accountant records history. A CFO rewrites your next quarter."
              intro="Cash flow, budgets and reporting owned by a Chartered Accountant, so growth stops consuming the cash it creates."
              tone="light"
            />
            <ul className="mt-9 space-y-4">
              {(services[0]?.points ?? []).map((point, i) => (
                <Reveal as="li" key={point} delay={i * 60} className="flex items-start gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-gold" />
                  <span className="text-on-emerald-muted">{point}</span>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={120} className="relative">
            <div className="absolute -inset-3 rounded-sm border border-gold/25" />
            <img
              src={dashboardImg}
              alt="Cash flow dashboard visualisation"
              loading="lazy"
              width={1408}
              height={1008}
              className="relative w-full rounded-sm object-cover"
            />
          </Reveal>
        </div>
      </Section>

      {/* Services */}
      <Section tone="cream">
        <SectionHead
          eyebrow="Our Core Expertise"
          title="Two retainers. One business that finally runs without you."
          intro="Financial leadership and operational leadership, tailored to scale your business profitably."
        />
        <div className="mt-14 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 60} className="group bg-card">
              <Link
                to="/services"
                hash={service.slug}
                className="block h-full border-b-2 border-transparent p-8 transition-colors hover:border-gold"
              >
                <service.icon className="size-7 text-emerald-mid" strokeWidth={1.5} />
                <h3 className="mt-6 text-xl font-bold text-foreground">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.short}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-emerald-mid">
                  Learn more{" "}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* How we work */}
      <Section tone="creamDeep">
        <SectionHead
          eyebrow="How We Work"
          title="From cash chaos to a business that runs on a system, in 4 moves."
        />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gold/50 md:block" />
          {processSteps.map((step, i) => (
            <Reveal as="li" key={step.number} delay={i * 90} className="relative">
              <span className="relative z-10 inline-flex size-12 items-center justify-center rounded-full border border-gold bg-cream font-display text-sm font-extrabold text-emerald-deep">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Testimonials */}
      <Section tone="cream">
        <SectionHead
          eyebrow="Success Stories"
          title="They were drowning in cash problems. Here's what happened next."
          intro="Owners who replaced financial guesswork with structure."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 80}
              className="flex flex-col justify-between border-t-2 border-gold bg-card p-8"
            >
              <p className="text-base leading-relaxed text-foreground">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-8">
                <p className="font-display font-bold text-foreground">{t.name}</p>
                <p className="mt-1 text-sm text-emerald-mid">{t.result}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="creamDeep">
        <SectionHead
          eyebrow="FAQ"
          title="Questions every owner asks before they stop the cash-flow chaos."
        />
        <dl className="mt-14 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2">
          {faqs.map((f) => (
            <div key={f.q} className="bg-card p-8">
              <dt className="text-lg font-bold text-foreground">{f.q}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* CTA */}
      <Section tone="emerald" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hairline-grid opacity-60" />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold leading-tight text-on-emerald md:text-4xl">
              Another month of guessing, or one call that changes how you see your money?
            </h2>
            <p className="mt-4 text-on-emerald-muted">
              Book a free consultation and get an honest read on where your cash is stuck.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-gold px-8 py-4 font-display text-sm font-bold tracking-wide text-emerald-deep transition-colors hover:bg-gold-soft"
          >
            Book My Free Cash Check <ArrowRight className="size-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
