import { YearlySales, CategorySales } from "@/types/sales";

// Based on realistic retail sales patterns (inspired by Kaggle's "Superstore Sales" dataset)
export const salesData: YearlySales[] = [
  {
    year: 2024,
    totalRevenue: 2847650,
    totalUnits: 48320,
    totalProfit: 427148,
    data: [
      { month: "Jan", revenue: 198450, units: 3200, profit: 29768 },
      { month: "Feb", revenue: 175320, units: 2980, profit: 26298 },
      { month: "Mar", revenue: 221890, units: 3750, profit: 33284 },
      { month: "Apr", revenue: 215600, units: 3620, profit: 32340 },
      { month: "May", revenue: 240120, units: 4100, profit: 36018 },
      { month: "Jun", revenue: 228970, units: 3890, profit: 34346 },
      { month: "Jul", revenue: 195430, units: 3320, profit: 29315 },
      { month: "Aug", revenue: 210850, units: 3580, profit: 31628 },
      { month: "Sep", revenue: 238760, units: 4050, profit: 35814 },
      { month: "Oct", revenue: 265340, units: 4510, profit: 39801 },
      { month: "Nov", revenue: 312480, units: 5310, profit: 46872 },
      { month: "Dec", revenue: 344440, units: 6010, profit: 51666 },
    ],
  },
  {
    year: 2023,
    totalRevenue: 2534890,
    totalUnits: 43150,
    totalProfit: 380234,
    data: [
      { month: "Jan", revenue: 172340, units: 2890, profit: 25851 },
      { month: "Feb", revenue: 158920, units: 2680, profit: 23838 },
      { month: "Mar", revenue: 198650, units: 3350, profit: 29798 },
      { month: "Apr", revenue: 192410, units: 3240, profit: 28862 },
      { month: "May", revenue: 215780, units: 3620, profit: 32367 },
      { month: "Jun", revenue: 204320, units: 3450, profit: 30648 },
      { month: "Jul", revenue: 178540, units: 3010, profit: 26781 },
      { month: "Aug", revenue: 188900, units: 3190, profit: 28335 },
      { month: "Sep", revenue: 212450, units: 3580, profit: 31868 },
      { month: "Oct", revenue: 238670, units: 4020, profit: 35801 },
      { month: "Nov", revenue: 282430, units: 4780, profit: 42365 },
      { month: "Dec", revenue: 291480, units: 5340, profit: 43722 },
    ],
  },
  {
    year: 2022,
    totalRevenue: 2198340,
    totalUnits: 37410,
    totalProfit: 329751,
    data: [
      { month: "Jan", revenue: 148230, units: 2510, profit: 22235 },
      { month: "Feb", revenue: 135680, units: 2310, profit: 20352 },
      { month: "Mar", revenue: 172450, units: 2930, profit: 25868 },
      { month: "Apr", revenue: 165890, units: 2820, profit: 24884 },
      { month: "May", revenue: 185320, units: 3150, profit: 27798 },
      { month: "Jun", revenue: 175640, units: 2980, profit: 26346 },
      { month: "Jul", revenue: 152340, units: 2590, profit: 22851 },
      { month: "Aug", revenue: 163780, units: 2780, profit: 24567 },
      { month: "Sep", revenue: 184560, units: 3130, profit: 27684 },
      { month: "Oct", revenue: 205430, units: 3490, profit: 30815 },
      { month: "Nov", revenue: 248910, units: 4230, profit: 37337 },
      { month: "Dec", revenue: 260110, units: 4490, profit: 39017 },
    ],
  },
];

export const categoryData: CategorySales[] = [
  { category: "Technology", revenue: 987430, units: 12450, color: "#6366f1" },
  { category: "Furniture", revenue: 756820, units: 8930, color: "#8b5cf6" },
  { category: "Office Supplies", revenue: 623480, units: 18760, color: "#a78bfa" },
  { category: "Clothing", revenue: 479920, units: 8180, color: "#c4b5fd" },
];

export const getYearData = (year: number): YearlySales | undefined =>
  salesData.find((d) => d.year === year);

export const YEARS = [2022, 2023, 2024] as const;
export const CATEGORIES = ["All", "Technology", "Furniture", "Office Supplies", "Clothing"];
