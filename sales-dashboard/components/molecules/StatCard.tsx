import { ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardBody } from "@/components/atoms/Card";

interface StatCardProps {
  title: string;
  value: string;
  change?: number;
  icon: ReactNode;
  color?: string;
  subtitle?: string;
}

export function StatCard({ title, value, change, icon, color = "indigo", subtitle }: StatCardProps) {
  const isPositive = change !== undefined && change >= 0;

  const colorMap: Record<string, string> = {
    indigo: "from-indigo-600/20 to-indigo-500/5 border-indigo-500/20 text-indigo-400",
    violet: "from-violet-600/20 to-violet-500/5 border-violet-500/20 text-violet-400",
    emerald: "from-emerald-600/20 to-emerald-500/5 border-emerald-500/20 text-emerald-400",
    sky: "from-sky-600/20 to-sky-500/5 border-sky-500/20 text-sky-400",
  };

  const iconBg: Record<string, string> = {
    indigo: "bg-indigo-500/10 text-indigo-400",
    violet: "bg-violet-500/10 text-violet-400",
    emerald: "bg-emerald-500/10 text-emerald-400",
    sky: "bg-sky-500/10 text-sky-400",
  };

  return (
    <Card className={`bg-gradient-to-br border ${colorMap[color]} relative overflow-hidden`}>
      <CardBody>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
              {title}
            </p>
            <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
            {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
          </div>
          <div className={`p-3 rounded-xl ${iconBg[color]}`}>{icon}</div>
        </div>

        {change !== undefined && (
          <div className="mt-4 flex items-center gap-1.5">
            {isPositive ? (
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5 text-red-400" />
            )}
            <span
              className={`text-xs font-semibold ${isPositive ? "text-emerald-400" : "text-red-400"}`}
            >
              {isPositive ? "+" : ""}
              {change.toFixed(1)}%
            </span>
            <span className="text-xs text-slate-600">vs last year</span>
          </div>
        )}
      </CardBody>
    </Card>
  );
}
