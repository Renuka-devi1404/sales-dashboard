"use client";

import { BarChart2, LineChart, PieChart, AreaChart } from "lucide-react";
import { Button } from "@/components/atoms/Button";
import { ChartType } from "@/types/sales";

interface ChartTypeSelectorProps {
  active: ChartType;
  onChange: (type: ChartType) => void;
}

const types: { type: ChartType; label: string; Icon: React.ElementType }[] = [
  { type: "bar", label: "Bar", Icon: BarChart2 },
  { type: "line", label: "Line", Icon: LineChart },
  { type: "area", label: "Area", Icon: AreaChart },
  { type: "pie", label: "Pie", Icon: PieChart },
];

export function ChartTypeSelector({ active, onChange }: ChartTypeSelectorProps) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/60 border border-white/8">
      {types.map(({ type, label, Icon }) => (
        <Button
          key={type}
          variant="ghost"
          size="sm"
          active={active === type}
          onClick={() => onChange(type)}
          className={`gap-1.5 ${
            active === type
              ? "bg-indigo-600 text-white hover:bg-indigo-500"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          <Icon className="w-3.5 h-3.5" />
          {label}
        </Button>
      ))}
    </div>
  );
}
