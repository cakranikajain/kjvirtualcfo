import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Mail, MessageSquare, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Book a Free Consultation — KJ Virtual CFO" },
      {
        name: "description",
        content:
          "Book a free consultation with CA Kranika Jain to review your cash flow and leadership needs.",
      },
      { property: "og:title", content: "Book a Free Consultation — KJ Virtual CFO" },
      {
        property: "og:description",
        content:
          "Take the first step towards business transformation. Tell us about your business and we'll get back within one working day.",
      },
    ],
  }),
  component: ContactPage,
});

const businessTypes = [
  "Manufacturing",
  "Retail / E-Commerce",
  "Services / Consulting",
  "Tech Startup",
  "Other",
];

const highlights = [
  { icon: Phone, title: "Discovery call", body: "A 30-minute call to understand your challenges." },
  { icon: MessageSquare, title: "Honest read", body: "Where your cash is stuck and what it costs." },
  { icon: Mail, title: "Next steps", body: "A clear proposal — no obligation to proceed." },
];

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="relative overflow-hidden bg-emerald-deep px-5 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 hairline-grid opacity-70" />
      <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow text-gold">Get In Touch</p>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] text-on-emerald md:text-5xl">
            Book your free consultation
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-on-emerald-muted">
            Take the first step towards business transformation. Tell us a little about your
            business and we&apos;ll get back within one working day.
          </p>
          <ul className="mt-12 space-y-8">
            {highlights.map((h, i) => (
              <Reveal as="li" key={h.title} delay={i * 80} className="flex gap-4">
                <h.icon className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.5} />
                <div>
                  <p className="font-display font-bold text-on-emerald">{h.title}</p>
                  <p className="mt-1 text-sm text-on-emerald-muted">{h.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="border border-gold/25 bg-emerald-mid/15 p-8 md:p-10">
          {submitted ? (
            <div className="flex h-full flex-col items-start justify-center py-10">
              <CheckCircle2 className="size-10 text-gold" strokeWidth={1.5} />
              <h2 className="mt-6 text-2xl font-extrabold text-on-emerald">Request received</h2>
              <p className="mt-3 text-on-emerald-muted">
                Thank you. We&apos;ll review your details and reach out within one working day to
                schedule your consultation.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-8 rounded-sm border border-gold/40 px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-emerald-deep"
              >
                Submit another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <Field id="name" label="Full Name">
                <input
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  className={inputClass}
                  placeholder="Your name"
                />
              </Field>
              <Field id="phone" label="Phone Number">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  className={inputClass}
                  placeholder="+91 00000 00000"
                />
              </Field>
              <Field id="email" label="Email Address">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className={inputClass}
                  placeholder="you@company.com"
                />
              </Field>
              <Field id="businessType" label="Business Type">
                <select id="businessType" name="businessType" required className={inputClass}>
                  <option value="">Select business type</option>
                  {businessTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="message" label="Message (Optional)">
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className={inputClass}
                  placeholder="Tell us about your business challenges"
                />
              </Field>
              <button
                type="submit"
                className="w-full rounded-sm bg-gold py-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-emerald-deep transition-colors hover:bg-gold-soft"
              >
                Request Consultation
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-sm border border-gold/25 bg-emerald-deep/60 px-4 py-3 text-on-emerald placeholder:text-on-emerald-muted/70 outline-none transition-colors focus:border-gold";

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-display text-xs font-bold uppercase tracking-[0.14em] text-gold"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
