"use client";

import { useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const trafficData = [
  { name: "Mon", users: 2400, sessions: 4000 },
  { name: "Tue", users: 1398, sessions: 3000 },
  { name: "Wed", users: 3800, sessions: 5800 },
  { name: "Thu", users: 3908, sessions: 5200 },
  { name: "Fri", users: 4800, sessions: 7200 },
  { name: "Sat", users: 3200, sessions: 4100 },
  { name: "Sun", users: 2900, sessions: 3800 },
];

const funnelData = [
  { name: "Visited", value: 12840 },
  { name: "Signed Up", value: 5420 },
  { name: "Activated", value: 3100 },
  { name: "Subscribed", value: 1450 },
];

const sourceData = [
  { name: "Organic", value: 42 },
  { name: "Direct", value: 28 },
  { name: "Referral", value: 18 },
  { name: "Social", value: 12 },
];

const PIE_COLORS = ["#34d399", "#60a5fa", "#a78bfa", "#fbbf24"];

const tabs = ["Overview", "Funnels", "Retention"] as const;
type Tab = (typeof tabs)[number];

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");

  return (
    <div className="rounded-2xl border border-gray-800 bg-gray-900/60 overflow-hidden">
      {/* Tab bar */}
      <div className="flex border-b border-gray-800 bg-gray-900/80">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-3 text-sm font-medium transition-colors ${
              activeTab === tab
                ? "text-emerald-400 border-b-2 border-emerald-400"
                : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-6">
        {activeTab === "Overview" && <OverviewPanel />}
        {activeTab === "Funnels" && <FunnelPanel />}
        {activeTab === "Retention" && <RetentionPanel />}
      </div>
    </div>
  );
}

function MetricCard({ label, value, change }: { label: string; value: string; change: string }) {
  const isPositive = change.startsWith("+");
  return (
    <div className="rounded-xl bg-gray-800/50 border border-gray-700/50 p-4">
      <p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-bold text-white mt-1">{value}</p>
      <p className={`text-xs mt-1 ${isPositive ? "text-emerald-400" : "text-red-400"}`}>
        {change} vs last week
      </p>
    </div>
  );
}

function OverviewPanel() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Active Users" value="12.8K" change="+14.2%" />
        <MetricCard label="Sessions" value="33.1K" change="+8.7%" />
        <MetricCard label="Avg. Duration" value="4m 32s" change="+3.1%" />
        <MetricCard label="Bounce Rate" value="32.4%" change="-2.8%" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl bg-gray-800/30 border border-gray-700/50 p-4">
          <p className="text-sm text-gray-400 mb-4">Traffic — Last 7 Days</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trafficData}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={false} />
              <YAxis tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: 8,
                  color: "#f3f4f6",
                }}
              />
              <Area
                type="monotone"
                dataKey="users"
                stroke="#34d399"
                strokeWidth={2}
                fill="url(#colorUsers)"
              />
              <Area
                type="monotone"
                dataKey="sessions"
                stroke="#60a5fa"
                strokeWidth={2}
                fill="transparent"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl bg-gray-800/30 border border-gray-700/50 p-4">
          <p className="text-sm text-gray-400 mb-4">Traffic Sources</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={sourceData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                dataKey="value"
                stroke="none"
              >
                {sourceData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#1f2937",
                  border: "1px solid #374151",
                  borderRadius: 8,
                  color: "#f3f4f6",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {sourceData.map((s, i) => (
              <div key={s.name} className="flex items-center gap-2 text-xs text-gray-400">
                <span
                  className="w-2 h-2 rounded-full inline-block"
                  style={{ background: PIE_COLORS[i] }}
                />
                {s.name} ({s.value}%)
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FunnelPanel() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-400">Conversion Funnel — This Month</p>
      <div className="grid sm:grid-cols-4 gap-4">
        {funnelData.map((step, i) => (
          <div key={step.name} className="text-center">
            <p className="text-2xl font-bold text-white">{step.value.toLocaleString()}</p>
            <p className="text-sm text-gray-400 mt-1">{step.name}</p>
            {i < funnelData.length - 1 && (
              <p className="text-xs text-emerald-400 mt-1">
                {((funnelData[i + 1].value / step.value) * 100).toFixed(1)}% &rarr;
              </p>
            )}
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-gray-800/30 border border-gray-700/50 p-4">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={funnelData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
            <XAxis type="number" tick={{ fill: "#9ca3af", fontSize: 12 }} axisLine={false} />
            <YAxis
              dataKey="name"
              type="category"
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              axisLine={false}
              width={90}
            />
            <Tooltip
              contentStyle={{
                background: "#1f2937",
                border: "1px solid #374151",
                borderRadius: 8,
                color: "#f3f4f6",
              }}
            />
            <Bar dataKey="value" fill="#34d399" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function RetentionPanel() {
  const cohorts = [
    { week: "Week 1", d1: 100, d7: 62, d14: 45, d30: 31 },
    { week: "Week 2", d1: 100, d7: 58, d14: 41, d30: 28 },
    { week: "Week 3", d1: 100, d7: 65, d14: 48, d30: 34 },
    { week: "Week 4", d1: 100, d7: 60, d14: 43, d30: 30 },
  ];

  function cellColor(val: number) {
    if (val >= 60) return "bg-emerald-600/40 text-emerald-200";
    if (val >= 40) return "bg-emerald-600/25 text-emerald-300";
    if (val >= 25) return "bg-emerald-600/15 text-emerald-400";
    return "bg-gray-800/50 text-gray-400";
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-400">Cohort Retention — Last 4 Weeks</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-500 text-xs uppercase tracking-wider">
              <th className="text-left py-2 pr-4">Cohort</th>
              <th className="py-2 px-3">Day 1</th>
              <th className="py-2 px-3">Day 7</th>
              <th className="py-2 px-3">Day 14</th>
              <th className="py-2 px-3">Day 30</th>
            </tr>
          </thead>
          <tbody>
            {cohorts.map((c) => (
              <tr key={c.week}>
                <td className="py-2 pr-4 text-gray-300 font-medium">{c.week}</td>
                {[c.d1, c.d7, c.d14, c.d30].map((val, i) => (
                  <td key={i} className="py-2 px-3 text-center">
                    <span className={`inline-block w-14 py-1 rounded-md text-xs font-medium ${cellColor(val)}`}>
                      {val}%
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
