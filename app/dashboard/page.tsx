"use client";

import { useState } from "react";
import { DashboardTemplate } from "@/components/templates/DashboardTemplate";
import { DashboardHeader } from "@/components/organisms/DashboardHeader";
import { StatsGrid } from "@/components/organisms/StatsGrid";
import { ChartPanel } from "@/components/organisms/ChartPanel";
import { CategoryBreakdown } from "@/components/organisms/CategoryBreakdown";
import { YearComparison } from "@/components/organisms/YearComparison";
import { TopMonths } from "@/components/organisms/TopMonths";
import { getYearData } from "@/lib/salesData";

export default function DashboardPage() {
  const [year, setYear] = useState(2024);
  const yearData = getYearData(year)!;

  return (
    <DashboardTemplate
      header={
        <DashboardHeader
          year={year}
          onYearChange={setYear}
          lastUpdated="June 2025"
        />
      }
      stats={<StatsGrid current={yearData} />}
      mainChart={<ChartPanel yearData={yearData} />}
      sidebar={
        <>
          <TopMonths data={yearData.data} year={year} />
          <CategoryBreakdown />
        </>
      }
      bottomCharts={
        <>
          <YearComparison />
          <div className="flex flex-col gap-4">
            {/* API Integration placeholder — shown as a card */}
            <div className="rounded-2xl border border-dashed border-white/10 bg-white/2 p-6 flex flex-col items-center justify-center gap-3 text-center min-h-[200px]">
              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">API Integration Ready</p>
                <p className="text-xs text-slate-700 mt-1 max-w-xs">
                  Replace <code className="text-indigo-500 font-mono text-[10px]">lib/salesData.ts</code> with a real
                  API call — e.g. Shopify, Stripe, or a custom backend endpoint.
                </p>
              </div>
            </div>
          </div>
        </>
      }
    />
  );
}
