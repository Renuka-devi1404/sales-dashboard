export interface MonthlySales {
  month: string;
  revenue: number;
  units: number;
  profit: number;
}

export interface YearlySales {
  year: number;
  data: MonthlySales[];
  totalRevenue: number;
  totalUnits: number;
  totalProfit: number;
}

export interface CategorySales {
  category: string;
  revenue: number;
  units: number;
  color: string;
}

export type ChartType = "bar" | "line" | "area" | "pie";

export interface FilterState {
  year: number;
  chartType: ChartType;
  salesThreshold: number;
  category: string;
}
