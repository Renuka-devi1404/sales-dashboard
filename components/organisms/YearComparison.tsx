"use client";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { salesData } from "@/lib/salesData";
import { formatCurrency } from "@/lib/utils";
import { Card, CardHeader, CardBody } from "@/components/atoms/Card";

export function YearComparison() {
  // Build month-by-month comparison
  const months = salesData[0].data.map((m) => m.month);
  const comparisonData = months.map((month, i) => ({
    month,
    "2022": salesData.find((y) => y.year === 2022)?.data[i].revenue ?? 0,
    "2023": salesData.find((y) => y.year === 2023)?.data[i].revenue ?? 0,
    "2024": salesData.find((y) => y.year === 2024)?.data[i].revenue ?? 0,
  }));

  return (
    <Card>
      <CardHeader>
        <h3 className="text-sm font-semibold text-white">Year-over-Year Comparison</h3>
        <p className="text-xs text-slate-600 mt-0.5">Monthly revenue across all years</p>
      </CardHeader>
      <CardBody>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={comparisonData} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "#64748b", fontSize: 10 }}
              axisLine={{ stroke: "#1e293b" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#64748b", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatCurrency(v)}
              width={65}
            />
            <Tooltip
              formatter={(v: unknown) => [formatCurrency(Number(v))]}
              contentStyle={{
                background: "#1e293b",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                fontSize: "12px",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "12px", color: "#64748b", paddingTop: "12px" }} />
            <Bar dataKey="2022" fill="#312e81" radius={[2, 2, 0, 0]} />
            <Bar dataKey="2023" fill="#6366f1" radius={[2, 2, 0, 0]} />
            <Bar dataKey="2024" fill="#a78bfa" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardBody>
    </Card>
  );
}
