import Link from "next/link";
import { buildMeta } from "@/lib/seo";

export const metadata = buildMeta({
  title: "Pricing",
  description: "Simple, transparent pricing for Beacon Analytics. Start free, scale as you grow.",
  path: "/pricing",
});

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For side projects and small apps getting started with analytics.",
    cta: "Start Free",
    highlighted: false,
    features: [
      "Up to 10K events / month",
      "1 project",
      "7-day data retention",
      "Core dashboards",
      "Community support",
    ],
  },
  {
    name: "Pro",
    price: "$49",
    period: "/ month",
    description: "For growing teams that need deeper insights and longer retention.",
    cta: "Start Free Trial",
    highlighted: true,
    badge: "Most Popular",
    features: [
      "Up to 1M events / month",
      "Unlimited projects",
      "12-month data retention",
      "Funnel & retention analysis",
      "Custom dashboards",
      "Team collaboration",
      "Email support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations with advanced security, compliance, and scale needs.",
    cta: "Contact Sales",
    highlighted: false,
    features: [
      "Unlimited events",
      "Unlimited projects",
      "Unlimited retention",
      "SSO & SAML",
      "Data warehouse export",
      "Dedicated account manager",
      "SLA & priority support",
    ],
  },
];

const faqs = [
  {
    q: "Can I try Beacon before committing?",
    a: "Yes — every plan starts with a 14-day free trial. No credit card required.",
  },
  {
    q: "What counts as an event?",
    a: "Any tracked action: page views, clicks, form submissions, or custom events you define.",
  },
  {
    q: "Can I switch plans later?",
    a: "Absolutely. Upgrade or downgrade anytime from your account settings.",
  },
  {
    q: "Is my data secure?",
    a: "We encrypt data at rest and in transit, and are SOC 2 Type II compliant. Enterprise plans include SAML SSO and audit logs.",
  },
];

export default function PricingPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-white mb-4">
          Simple, transparent pricing
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Start free. Scale as your product grows. No hidden fees, no surprises.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-24">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`relative rounded-2xl p-8 border ${
              tier.highlighted
                ? "border-emerald-600 bg-gray-900/80 ring-1 ring-emerald-600/30"
                : "border-gray-800 bg-gray-900/50"
            }`}
          >
            {tier.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                {tier.badge}
              </span>
            )}
            <h2 className="text-xl font-bold text-white mb-1">{tier.name}</h2>
            <div className="flex items-baseline gap-1 mb-3">
              <span className="text-4xl font-extrabold text-white">{tier.price}</span>
              {tier.period && (
                <span className="text-gray-500 text-sm">{tier.period}</span>
              )}
            </div>
            <p className="text-sm text-gray-400 mb-6">{tier.description}</p>
            <Link
              href="/contact"
              className={`block text-center px-6 py-3 rounded-lg font-semibold text-sm transition-colors mb-8 ${
                tier.highlighted
                  ? "bg-emerald-600 text-white hover:bg-emerald-500"
                  : "border border-gray-700 text-gray-300 hover:bg-gray-800"
              }`}
            >
              {tier.cta}
            </Link>
            <ul className="space-y-3">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-gray-300">
                  <svg
                    className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-white text-center mb-10">
          Frequently asked questions
        </h2>
        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q} className="border-b border-gray-800 pb-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-gray-400 text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
