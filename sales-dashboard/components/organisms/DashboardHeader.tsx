"use client";

import { BarChart3, RefreshCw } from "lucide-react";
import { YearSelector } from "@/components/molecules/YearSelector";
import { Badge } from "@/components/atoms/Badge";

interface DashboardHeaderProps {
  year: number;
  onYearChange: (year: number) => void;
  lastUpdated?: string;
}

export function DashboardHeader({ year, onYearChange, lastUpdated }: DashboardHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-indigo-600/20 border border-indigo-500/30">
          <BarChart3 className="w-5 h-5 text-indigo-400" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-white tracking-tight">Sales Dashboard</h1>
            <Badge variant="info">Superstore Data</Badge>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">
            {lastUpdated ? (
              <span className="flex items-center gap-1">
                <RefreshCw className="w-3 h-3" /> Updated {lastUpdated}
              </span>
            ) : (
              "Retail performance analytics · 2022–2024"
            )}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-slate-600 hidden sm:block">View year</span>
        <YearSelector active={year} onChange={onYearChange} />
      </div>
    </div>
  );
}
