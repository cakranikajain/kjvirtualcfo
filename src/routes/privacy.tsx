import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/site/Section";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — KJ Virtual CFO" },
      {
        name: "description",
        content:
          "How KJ Virtual CFO collects, uses, shares and protects the personal information you send us, and the rights you have over it.",
      },
      { property: "og:title", content: "Privacy Policy — KJ Virtual CFO" },
      {
        property: "og:description",
        content:
          "What we collect when you enquire about our Virtual CFO and Virtual CEO services — how we use it, how long we keep it, and how to ask us to remove it.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kjvirtualcfo.com/privacy" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://kjvirtualcfo.com/privacy" }],
  }),
  component: PrivacyPage,
});

const summary = [
  {
    label: "What we collect",
    body: "The details you type into our enquiry form, plus basic visit statistics.",
  },
  {
    label: "Why we collect it",
    body: "To answer you, deliver what you signed up for, and keep the accounting records the law requires.",
  },
  {
    label: "What we never do",
    body: "We do not sell your data, and we do not store card numbers — payments run on a secure gateway.",
  },
];

type PolicySection = {
  id: string;
  title: string;
  paras: string[];
  bullets?: string[];
};

const policySections: PolicySection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    paras: [
      "KJ Virtual CFO is the consulting practice of CA Kranika Jain. This policy explains what personal information we collect when you visit this website or contact us, what we do with it, who we share it with, and the choices you have.",
      "Where we act on information you send us, we are the party responsible for it. If you have a question about this policy or about how your information is handled, the fastest route is our contact page.",
    ],
  },
  {
    id: "what-we-collect",
    title: "Information we collect",
    paras: ["We only ask for what a conversation about your business actually needs."],
    bullets: [
      "Enquiry details — the name, phone number, email address, business type and message you submit on our consultation form.",
      "Engagement details — the service you sign up for, your contact details, and the billing information needed to raise an invoice.",
      "Payment information — processed by a third-party payment gateway. We receive a confirmation and the reference needed for our records; full card or account numbers are not held on our systems.",
      "Correspondence — emails, call notes and messages you send us, so whoever picks up your query has the context.",
      "Technical data — your IP address, browser and device type, the pages you view and how you arrived here, collected through cookies and basic site analytics.",
    ],
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    paras: [
      "Your information is used to run the engagement you asked for, and nothing beyond that.",
    ],
    bullets: [
      "To reply to your enquiry and schedule the consultation call.",
      "To confirm, deliver and support a service you signed up for.",
      "To send only the updates you agreed to receive, with an unsubscribe option on every message.",
      "To raise invoices, collect payment and maintain accounting and tax records.",
      "To keep the website secure, understand which pages are useful, and improve what we publish.",
      "To meet a legal or professional obligation, including record-keeping required of a practising Chartered Accountant.",
    ],
  },
  {
    id: "lawful-basis",
    title: "The legal basis we rely on",
    paras: [
      "We handle personal information on the grounds of your consent, the steps needed to perform a contract with you, our legitimate interest in running a consulting practice, and compliance with applicable law — including India's Digital Personal Data Protection Act, 2023 and the rules made under it.",
      "Where processing rests on consent, you may withdraw it at any time. Withdrawing consent does not affect processing that already took place, and may mean we can no longer provide a service that depends on that information.",
    ],
  },
  {
    id: "who-we-share",
    title: "Who we share it with",
    paras: [
      "We do not sell or rent your personal information, and we do not share it for someone else's advertising.",
    ],
    bullets: [
      "Service providers who host this website, deliver email, process payments, run video calls, or hold our accounting and scheduling tools — each limited to what their job requires.",
      "Professional advisers, auditors, or authorities, where we are legally required or permitted to disclose.",
      "A successor practice, in the event of a merger, acquisition or transfer of the business, subject to this policy.",
    ],
  },
  {
    id: "retention",
    title: "How long we keep it",
    paras: [
      "Enquiry and enquiry-adjacent records are kept while there is an active conversation and for a reasonable period afterwards so we can pick up where we left off; after that they are deleted or anonymised.",
      "Invoices, receipts and engagement records are kept for the period Indian law requires for accounting and tax purposes, which is longer than the marketing data above.",
      "You can ask us to delete your enquiry details sooner — see your rights below.",
    ],
  },
  {
    id: "security",
    title: "How we protect it",
    paras: [
      "The site is served over HTTPS, access to systems holding client information is restricted to the people who need it, and payment data is handled by a PCI-compliant gateway rather than by us.",
      "No method of transmission or storage is perfectly secure. If a breach ever affected your information and created a risk to you, we would tell you and the relevant authority as the law requires.",
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    paras: ["You can ask us, at any time and without charge, to:"],
    bullets: [
      "Tell you what personal information we hold about you and give you a copy of it.",
      "Correct, complete or update information that is wrong or out of date.",
      "Delete information that is no longer needed for the purposes above.",
      "Withdraw consent for a particular use, such as future updates.",
      "Hear from us about a concern, as part of our grievance redressal process.",
    ],
  },
  {
    id: "how-to-exercise",
    title: "How to make a request",
    paras: [
      "Send us a message through the contact page and tell us which of the rights above you are asking us to act on, along with the name and email or phone number you used with us. We may ask you to confirm you are the person the information belongs to before we act.",
      "We aim to acknowledge requests promptly and to resolve them within thirty days. If a request is complex or we receive many of them, we will tell you where we stand and why there is a delay.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and similar technology",
    paras: [
      "Small files called cookies keep the site working, remember your preferences, and tell us which pages are being read.",
      "You can block or delete cookies in your browser settings. Essential cookies are needed for forms and secure pages to work; turning off analytics cookies simply means we lose the visit statistics, not the site itself.",
    ],
  },
  {
    id: "third-party-links",
    title: "Links to other websites",
    paras: [
      "Pages here sometimes link to payment providers or other services. Once you follow one of those links, the privacy policy of that service governs your information, and this policy no longer applies. We encourage you to read it before you hand anything over.",
    ],
  },
  {
    id: "children",
    title: "Children",
    paras: [
      "This website and our services are built for business owners and finance professionals, and are not directed at anyone under eighteen. We do not knowingly collect information from a minor. If you believe a child has sent us personal information, tell us and we will remove it.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    paras: [
      "We may update this page as our services, tools or legal obligations change. The revised date at the top of the page reflects the latest version, and material changes will be signalled on the site rather than only buried here.",
    ],
  },
];

function PrivacyPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-emerald-deep px-5 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 hairline-grid opacity-70" />
        <div className="relative mx-auto max-w-6xl">
          <p className="eyebrow text-gold">KJ Virtual CFO</p>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.05] text-on-emerald md:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-on-emerald-muted">
            Written in plain language so you can see exactly what happens to the details you hand
            us. Last updated 15 October 2026.
          </p>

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
          <nav aria-label="Policy sections" className="self-start lg:sticky lg:top-28">
            <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-gold">
              On this page
            </p>
            <ul className="mt-5 space-y-2.5 border-l border-border pl-5">
              {policySections.map((section) => (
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
            {policySections.map((section, i) => (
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
