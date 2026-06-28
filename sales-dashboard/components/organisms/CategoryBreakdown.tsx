"use client";

import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from "recharts";
import { categoryData } from "@/lib/salesData";
import { formatCurrency } from "@/lib/utils";
import { Card, CardHeader, CardBody } from "@/components/atoms/Card";

export function CategoryBreakdown() {
  return (
    <Card>
      <CardHeader>
        <h3 className="text-sm font-semibold text-white">Revenue by Category</h3>
        <p className="text-xs text-slate-600 mt-0.5">2024 annual breakdown</p>
      </CardHeader>
      <CardBody>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={categoryData} layout="vertical" barSize={20}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: "#64748b", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatCurrency(v)}
            />
            <YAxis
              type="category"
              dataKey="category"
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={110}
            />
            <Tooltip
              formatter={(v: unknown) => [formatCurrency(Number(v)), "Revenue"]}
              contentStyle={{
                background: "#1e293b",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="revenue" radius={[0, 6, 6, 0]}>
              {categoryData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        <div className="mt-4 space-y-2">
          {categoryData.map((cat) => {
            const total = categoryData.reduce((s, c) => s + c.revenue, 0);
            const pct = ((cat.revenue / total) * 100).toFixed(1);
            return (
              <div key={cat.category} className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: cat.color }} />
                <span className="text-xs text-slate-400 flex-1">{cat.category}</span>
                <span className="text-xs text-slate-500">{formatCurrency(cat.revenue)}</span>
                <span className="text-xs font-mono text-slate-600 w-10 text-right">{pct}%</span>
              </div>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}
