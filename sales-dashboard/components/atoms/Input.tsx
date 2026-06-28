import { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: ReactNode;
  hint?: string;
}

export function Input({ label, icon, hint, className = "", ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-xs font-medium text-slate-400 uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
            {icon}
          </span>
        )}
        <input
          className={`w-full rounded-lg bg-slate-900/60 border border-white/10 text-slate-200 placeholder-slate-600
            focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50
            transition-all duration-150 text-sm py-2
            ${icon ? "pl-9 pr-4" : "px-4"}
            ${className}`}
          {...props}
        />
      </div>
      {hint && <p className="text-xs text-slate-600">{hint}</p>}
    </div>
  );
}
