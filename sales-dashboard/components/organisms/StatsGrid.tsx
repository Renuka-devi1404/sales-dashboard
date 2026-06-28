import { DollarSign, Package, TrendingUp, BarChart3 } from "lucide-react";
import { StatCard } from "@/components/molecules/StatCard";
import { YearlySales } from "@/types/sales";
import { formatCurrency, formatNumber, getPctChange } from "@/lib/utils";
import { salesData } from "@/lib/salesData";

interface StatsGridProps {
  current: YearlySales;
}

export function StatsGrid({ current }: StatsGridProps) {
  const prevYear = salesData.find((d) => d.year === current.year - 1);

  const revenueChange = prevYear
    ? getPctChange(current.totalRevenue, prevYear.totalRevenue)
    : undefined;
  const unitsChange = prevYear
    ? getPctChange(current.totalUnits, prevYear.totalUnits)
    : undefined;
  const profitChange = prevYear
    ? getPctChange(current.totalProfit, prevYear.totalProfit)
    : undefined;

  const margin = ((current.totalProfit / current.totalRevenue) * 100).toFixed(1);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        title="Total Revenue"
        value={formatCurrency(current.totalRevenue)}
        change={revenueChange}
        icon={<DollarSign className="w-5 h-5" />}
        color="indigo"
        subtitle={`${current.year} annual`}
      />
      <StatCard
        title="Units Sold"
        value={formatNumber(current.totalUnits)}
        change={unitsChange}
        icon={<Package className="w-5 h-5" />}
        color="violet"
        subtitle="across all categories"
      />
      <StatCard
        title="Net Profit"
        value={formatCurrency(current.totalProfit)}
        change={profitChange}
        icon={<TrendingUp className="w-5 h-5" />}
        color="emerald"
        subtitle="after expenses"
      />
      <StatCard
        title="Profit Margin"
        value={`${margin}%`}
        icon={<BarChart3 className="w-5 h-5" />}
        color="sky"
        subtitle="revenue to profit ratio"
      />
    </div>
  );
}
