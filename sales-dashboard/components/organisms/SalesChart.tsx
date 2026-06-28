"use client";

import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer,
} from "recharts";
import { MonthlySales, ChartType } from "@/types/sales";
import { formatCurrency } from "@/lib/utils";

interface SalesChartProps {
  data: MonthlySales[];
  chartType: ChartType;
  threshold?: number;
  year: number;
}

const COLORS = {
  revenue: "#6366f1",
  profit: "#8b5cf6",
  units: "#a78bfa",
  below: "#1e1b4b",
};

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 border border-white/10 rounded-xl p-3 shadow-2xl shadow-black/40">
        <p className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">{label}</p>
        {payload.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2 text-sm">
            <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-slate-400 capitalize">{entry.name}:</span>
            <span className="text-white font-mono font-semibold">
              {entry.name === "units" ? entry.value.toLocaleString() : formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const PIE_COLORS = ["#6366f1", "#8b5cf6", "#a78bfa", "#c4b5fd", "#e0e7ff", "#818cf8", "#4f46e5", "#4338ca", "#3730a3", "#312e81", "#1e1b4b", "#0f0e26"];

export function SalesChart({ data, chartType, threshold = 0, year }: SalesChartProps) {
  const filtered = threshold > 0 ? data.filter((d) => d.revenue >= threshold) : data;

  const commonAxis = {
    xAxis: (
      <XAxis
        dataKey="month"
        tick={{ fill: "#64748b", fontSize: 11 }}
        axisLine={{ stroke: "#1e293b" }}
        tickLine={false}
      />
    ),
    yAxis: (
      <YAxis
        tick={{ fill: "#64748b", fontSize: 11 }}
        axisLine={false}
        tickLine={false}
        tickFormatter={(v) => formatCurrency(v)}
        width={70}
      />
    ),
    grid: <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />,
    tooltip: <Tooltip content={<CustomTooltip />} />,
    legend: (
      <Legend
        wrapperStyle={{ fontSize: "12px", color: "#64748b", paddingTop: "16px" }}
      />
    ),
  };

  if (chartType === "pie") {
    const pieData = data.map((d) => ({
      name: d.month,
      value: d.revenue,
    }));
    return (
      <ResponsiveContainer width="100%" height={340}>
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={140}
            paddingAngle={3}
            dataKey="value"
            label={false}
            labelLine={false}
          >
            {pieData.map((_, i) => (
              <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: unknown) => [formatCurrency(Number(value)), "Revenue"]}
            contentStyle={{
              background: "#1e293b",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              fontSize: "12px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  if (chartType === "bar") {
    return (
      <ResponsiveContainer width="100%" height={340}>
        <BarChart data={filtered} barCategoryGap="30%">
          {commonAxis.grid}
          {commonAxis.xAxis}
          {commonAxis.yAxis}
          {commonAxis.tooltip}
          {commonAxis.legend}
          <Bar dataKey="revenue" fill={COLORS.revenue} radius={[4, 4, 0, 0]} name="Revenue" />
          <Bar dataKey="profit" fill={COLORS.profit} radius={[4, 4, 0, 0]} name="Profit" />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (chartType === "line") {
    return (
      <ResponsiveContainer width="100%" height={340}>
        <LineChart data={filtered}>
          {commonAxis.grid}
          {commonAxis.xAxis}
          {commonAxis.yAxis}
          {commonAxis.tooltip}
          {commonAxis.legend}
          <Line
            type="monotone"
            dataKey="revenue"
            stroke={COLORS.revenue}
            strokeWidth={2.5}
            dot={{ fill: COLORS.revenue, r: 4, strokeWidth: 0 }}
            activeDot={{ r: 6, strokeWidth: 0 }}
            name="Revenue"
          />
          <Line
            type="monotone"
            dataKey="profit"
            stroke={COLORS.profit}
            strokeWidth={2.5}
            dot={{ fill: COLORS.profit, r: 4, strokeWidth: 0 }}
            activeDot={{ r: 6, strokeWidth: 0 }}
            name="Profit"
          />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  // Area chart (default)
  return (
    <ResponsiveContainer width="100%" height={340}>
      <AreaChart data={filtered}>
        <defs>
          <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.revenue} stopOpacity={0.3} />
            <stop offset="95%" stopColor={COLORS.revenue} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.profit} stopOpacity={0.3} />
            <stop offset="95%" stopColor={COLORS.profit} stopOpacity={0} />
          </linearGradient>
        </defs>
        {commonAxis.grid}
        {commonAxis.xAxis}
        {commonAxis.yAxis}
        {commonAxis.tooltip}
        {commonAxis.legend}
        <Area
          type="monotone"
          dataKey="revenue"
          stroke={COLORS.revenue}
          strokeWidth={2.5}
          fill="url(#revenueGrad)"
          name="Revenue"
        />
        <Area
          type="monotone"
          dataKey="profit"
          stroke={COLORS.profit}
          strokeWidth={2.5}
          fill="url(#profitGrad)"
          name="Profit"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
