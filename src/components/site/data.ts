import { Briefcase, Target, type LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  long: string;
  points: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "virtual-cfo",
    title: "Virtual CFO",
    short: "Strategic financial leadership without the full-time cost.",
    long: "Board-level financial leadership on a retainer. Cash flow, budgets, reporting and funding readiness, owned by a Chartered Accountant who knows your numbers.",
    points: [
      "Cash flow planning and management",
      "Monthly financial reports and review meetings",
      "Budgets, forecasts and variance control",
      "Profitability, pricing and fundraising readiness",
    ],
    icon: Target,
  },
  {
    slug: "virtual-ceo",
    title: "Virtual CEO",
    short: "Operational leadership that runs the business without you in every decision.",
    long: "An experienced operator on a retainer who turns strategy into execution. Priorities, accountability and systems are set so the business runs on process, not on the owner's memory.",
    points: [
      "Strategy, goals and quarterly priorities",
      "Clear process ownership across functions",
      "Team accountability and performance reviews",
      "Weekly operating rhythm and decision support",
    ],
    icon: Briefcase,
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Consultation",
    body: "Initial discovery call to understand your business challenges.",
  },
  {
    number: "02",
    title: "Analysis",
    body: "Deep dive into your financials, operations and cash flow.",
  },
  {
    number: "03",
    title: "Implementation",
    body: "Deploying systems, processes and reporting structures.",
  },
  {
    number: "04",
    title: "Growth",
    body: "Monitoring KPIs and driving sustainable profitability.",
  },
];
