import { Card, CardHeader, CardBody } from "@/components/atoms/Card";
import { MonthlySales } from "@/types/sales";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp } from "lucide-react";

interface TopMonthsProps {
  data: MonthlySales[];
  year: number;
}

export function TopMonths({ data, year }: TopMonthsProps) {
  const sorted = [...data].sort((a, b) => b.revenue - a.revenue).slice(0, 5);
  const max = sorted[0].revenue;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-indigo-400" />
          <h3 className="text-sm font-semibold text-white">Top Months {year}</h3>
        </div>
        <p className="text-xs text-slate-600 mt-0.5">Ranked by revenue</p>
      </CardHeader>
      <CardBody className="space-y-3">
        {sorted.map((month, i) => {
          const pct = (month.revenue / max) * 100;
          const margin = ((month.profit / month.revenue) * 100).toFixed(0);
          return (
            <div key={month.month} className="space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-mono text-slate-700 w-4">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-medium text-slate-300">{month.month}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-mono text-white">{formatCurrency(month.revenue)}</span>
                  <span className="text-xs text-slate-600 ml-2">{margin}% margin</span>
                </div>
              </div>
              <div className="h-1 rounded-full bg-slate-800 overflow-hidden ml-6">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </CardBody>
    </Card>
  );
}
