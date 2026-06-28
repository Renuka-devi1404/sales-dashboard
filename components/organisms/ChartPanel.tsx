"use client";

import { useState } from "react";
import { Card, CardHeader, CardBody } from "@/components/atoms/Card";
import { Badge } from "@/components/atoms/Badge";
import { ChartTypeSelector } from "@/components/molecules/ChartTypeSelector";
import { ThresholdFilter } from "@/components/molecules/ThresholdFilter";
import { SalesChart } from "@/components/organisms/SalesChart";
import { YearlySales, ChartType } from "@/types/sales";
import { formatCurrency } from "@/lib/utils";
import { Filter } from "lucide-react";

interface ChartPanelProps {
  yearData: YearlySales;
}

export function ChartPanel({ yearData }: ChartPanelProps) {
  const [chartType, setChartType] = useState<ChartType>("area");
  const [threshold, setThreshold] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const visibleMonths = threshold > 0
    ? yearData.data.filter((d) => d.revenue >= threshold).length
    : yearData.data.length;

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-white">
                Monthly Sales Performance
              </h3>
              <Badge variant={threshold > 0 ? "warning" : "default"}>
                {visibleMonths} months
              </Badge>
            </div>
            <p className="text-xs text-slate-600 mt-0.5">
              Revenue & profit trend for {yearData.year}
              {threshold > 0 && ` · filtered ≥ ${formatCurrency(threshold)}`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ChartTypeSelector active={chartType} onChange={setChartType} />
            <button
              onClick={() => setShowFilters((v) => !v)}
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                showFilters || threshold > 0
                  ? "bg-indigo-600/20 border-indigo-500/30 text-indigo-400"
                  : "bg-white/5 border-white/10 text-slate-500 hover:text-slate-300"
              }`}
              title="Toggle filters"
            >
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-white/6">
            <ThresholdFilter
              value={threshold}
              onChange={setThreshold}
              max={400000}
            />
          </div>
        )}
      </CardHeader>

      <CardBody className="pt-4">
        <SalesChart
          data={yearData.data}
          chartType={chartType}
          threshold={threshold}
          year={yearData.year}
        />
      </CardBody>
    </Card>
  );
}
