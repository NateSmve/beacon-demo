import Link from "next/link";
import DashboardPreview from "@/components/DashboardPreview";

const stats = [
  { value: "12K+", label: "Companies" },
  { value: "2.4B", label: "Events / day" },
  { value: "99.99%", label: "Uptime" },
  { value: "<50ms", label: "Query time" },
];

const features = [
  {
    icon: "~",
    title: "Real-Time Dashboards",
    body: "Watch user behavior unfold live. No more waiting hours for batch-processed reports.",
  },
  {
    icon: "#",
    title: "Funnel Analysis",
    body: "See exactly where users drop off. Identify friction points and optimize conversion flows.",
  },
  {
    icon: "%",
    title: "Retention Cohorts",
    body: "Track how well you keep users over time with automated cohort analysis and heatmaps.",
  },
  {
    icon: "@",
    title: "Event Tracking",
    body: "Auto-capture clicks, page views, and custom events with a single script tag.",
  },
  {
    icon: "&",
    title: "Team Collaboration",
    body: "Share dashboards, annotations, and insights. Everyone on the same page, always.",
  },
  {
    icon: "!",
    title: "Privacy-First",
    body: "GDPR and CCPA compliant out of the box. Your users' data stays protected.",
  },
];

const steps = [
  { num: "1", title: "Install the SDK", body: "Add one script tag or npm package to your app." },
  { num: "2", title: "Define your events", body: "Track what matters — sign-ups, purchases, feature usage." },
  { num: "3", title: "Get insights in minutes", body: "Dashboards populate automatically. Start making data-driven decisions." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block text-xs font-semibold tracking-widest uppercase text-emerald-400 bg-emerald-950 border border-emerald-800 rounded-full px-4 py-1.5 mb-6">
          Product Analytics Platform
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Understand your users.
          <br />
          <span className="text-emerald-400">Build what matters.</span>
        </h1>
        <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto">
          Beacon gives product teams real-time analytics, funnel insights, and
          retention metrics — so you can ship features users actually want.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <Link
            href="/contact"
            className="px-6 py-3 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-500 transition-colors"
          >
            Start Free Trial
          </Link>
          <Link
            href="/pricing"
            className="px-6 py-3 rounded-lg border border-gray-700 text-gray-300 font-semibold hover:bg-gray-800 transition-colors"
          >
            View Pricing
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-gray-800 bg-gray-900/30">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-bold text-emerald-400">{s.value}</p>
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
            Live Preview
          </p>
          <h2 className="text-3xl font-bold text-white">
            See your data come alive
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Interactive dashboards, funnel breakdowns, and retention cohorts — all in one place.
          </p>
        </div>
        <DashboardPreview />
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 text-center mb-3">
          Features
        </p>
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Everything you need to grow
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl bg-gray-900/50 border border-gray-800 p-6 hover:border-gray-700 transition-colors"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-400 font-mono text-lg mb-4">
                {f.icon}
              </span>
              <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
          How It Works
        </p>
        <h2 className="text-3xl font-bold text-white mb-12">
          Up and running in minutes
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((s) => (
            <div key={s.num}>
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-emerald-900/50 border border-emerald-800 text-emerald-400 font-bold text-lg mb-4">
                {s.num}
              </span>
              <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-gray-400 text-sm">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Ready to see what your users are really doing?
        </h2>
        <p className="text-gray-400 mb-8">
          Start your 14-day free trial. No credit card required.
        </p>
        <Link
          href="/contact"
          className="inline-block px-8 py-3 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-500 transition-colors"
        >
          Get Started Free
        </Link>
      </section>
    </>
  );
}
