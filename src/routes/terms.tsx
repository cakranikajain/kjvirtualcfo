import { createFileRoute } from "@tanstack/react-router";

import { LegalPage, type LegalSection } from "@/components/site/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — KJ Virtual CFO" },
      { name: "description", content: "The terms for using the KJ Virtual CFO website and app." },
      { property: "og:title", content: "Terms of Service — KJ Virtual CFO" },
      { property: "og:url", content: "https://kjvirtualcfo.com/terms" },
    ],
    links: [{ rel: "canonical", href: "https://kjvirtualcfo.com/terms" }],
  }),
  component: TermsPage,
});

const summary = [
  { label: "Your data", body: "Your business data stays yours." },
  { label: "Your decisions", body: "We advise; you decide." },
  { label: "Contact", body: "info@kjvirtualcfo.com" },
];

const termsSections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Agreeing to these terms",
    paras: [
      "These terms apply to the KJ Virtual CFO website and the KJ Virtual CFO app, run by the consulting practice of CA Kranika Jain. By using either, you agree to them. If you use them for a business, you confirm you may agree on its behalf.",
    ],
  },
  {
    id: "services",
    title: "What we provide",
    paras: [
      "We provide Virtual CFO and Virtual CEO services, and an app our clients use to manage finance and operations work. The scope and fees of an engagement are set out in the proposal or agreement with you. If that document differs from these terms, that document applies.",
    ],
  },
  {
    id: "accounts",
    title: "Your account",
    paras: [
      "Keep your sign-in details private and tell us promptly if you think someone else has used them. You are responsible for activity under your account and for giving access only to people who should have it.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    paras: [
      "Do not break the law with the service, upload material you have no right to use, try to reach data that is not yours, disrupt the service, or copy or resell it without our written permission.",
    ],
  },
  {
    id: "your-data",
    title: "Your data",
    paras: [
      "Your business data remains yours. You allow us to process it to provide the service. You are responsible for its accuracy and for having the right to share it with us. Our Privacy Policy explains how personal information is handled.",
    ],
  },
  {
    id: "third-party",
    title: "Connected services",
    paras: [
      "You may connect third-party services such as Google Drive and Google Calendar. Their own terms apply to them. You can disconnect them at any time, and features that depend on them will then stop working.",
    ],
  },
  {
    id: "advice",
    title: "Reports and advice",
    paras: [
      "Figures, reports and suggestions depend on the information supplied to us and may include automated or AI-assisted output. Check important results before acting. Business decisions remain yours, and we do not guarantee any financial result.",
    ],
  },
  {
    id: "availability",
    title: "Availability",
    paras: [
      "We work to keep the website and app available, but they are provided as they are and may be interrupted for maintenance or reasons outside our control.",
    ],
  },
  {
    id: "liability",
    title: "Limit of liability",
    paras: [
      "To the extent the law allows, we are not liable for indirect or consequential loss, including lost profit or data. Our total liability for a claim is limited to the fees you paid us in the twelve months before it.",
    ],
  },
  {
    id: "termination",
    title: "Ending use",
    paras: [
      "You may stop using the service at any time. We may suspend or end access if these terms are broken or fees are unpaid. Ask us before closing an account if you need a copy of your data.",
    ],
  },
  {
    id: "law",
    title: "Governing law",
    paras: [
      "These terms are governed by the laws of India, and the courts of India have jurisdiction.",
    ],
  },
  {
    id: "changes",
    title: "Changes and contact",
    paras: [
      "We may update these terms and will change the date at the top when we do. Questions can be sent to info@kjvirtualcfo.com.",
    ],
  },
];

function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="The rules for using our website and app. Last updated 29 December 2026."
      summary={summary}
      sections={termsSections}
    />
  );
}
