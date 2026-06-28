import { ReactNode } from "react";

interface DashboardTemplateProps {
  header: ReactNode;
  stats: ReactNode;
  mainChart: ReactNode;
  sidebar: ReactNode;
  bottomCharts: ReactNode;
}

export function DashboardTemplate({
  header,
  stats,
  mainChart,
  sidebar,
  bottomCharts,
}: DashboardTemplateProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Background grid */}
      <div
        className="fixed inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header */}
        <div>{header}</div>

        {/* Stats Row */}
        <div>{stats}</div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">{mainChart}</div>
          <div className="space-y-6">{sidebar}</div>
        </div>

        {/* Bottom Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">{bottomCharts}</div>
      </div>
    </div>
  );
}
