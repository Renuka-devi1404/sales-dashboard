"use client";

import { SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/atoms/Input";
import { formatCurrency } from "@/lib/utils";

interface ThresholdFilterProps {
  value: number;
  onChange: (val: number) => void;
  max?: number;
}

export function ThresholdFilter({ value, onChange, max = 400000 }: ThresholdFilterProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
          <SlidersHorizontal className="w-3 h-3" />
          Revenue Threshold
        </label>
        <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20">
          {formatCurrency(value)}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={max}
        step={5000}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none bg-slate-700 accent-indigo-500 cursor-pointer"
      />
      <div className="flex justify-between text-xs text-slate-700">
        <span>$0</span>
        <span>{formatCurrency(max)}</span>
      </div>
      <Input
        type="number"
        min={0}
        max={max}
        step={1000}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        placeholder="Enter custom threshold..."
        hint="Filters months below this revenue"
      />
    </div>
  );
}
