"use client";

import { Button } from "@/components/atoms/Button";
import { YEARS } from "@/lib/salesData";

interface YearSelectorProps {
  active: number;
  onChange: (year: number) => void;
}

export function YearSelector({ active, onChange }: YearSelectorProps) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/60 border border-white/8">
      {YEARS.map((year) => (
        <Button
          key={year}
          variant="ghost"
          size="sm"
          onClick={() => onChange(year)}
          className={`${
            active === year
              ? "bg-indigo-600 text-white hover:bg-indigo-500"
              : "text-slate-500 hover:text-slate-300"
          }`}
        >
          {year}
        </Button>
      ))}
    </div>
  );
}
