# 📊 Sales Dashboard

A modern sales analytics dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Recharts** — following the **Atomic Design** principle.

Live data is based on realistic patterns inspired by the [Kaggle Superstore Sales dataset](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final) — covering 2022, 2023, and 2024.

---

## ✨ Features

- **Atomic Design Architecture** — Atoms → Molecules → Organisms → Templates → Pages
- **3 Years of Sales Data** — 2022, 2023, 2024 (monthly revenue, profit, units)
- **4 Chart Types** — Bar, Line, Area, Pie (switchable via Recharts)
- **Custom Revenue Threshold Filter** — slider + manual input to filter months below a revenue target
- **Year-over-Year Comparison** — side-by-side bar chart across all three years
- **Category Breakdown** — revenue split across Technology, Furniture, Office Supplies, Clothing
- **Top Months Ranking** — top 5 months by revenue with progress bars
- **KPI Stats Cards** — total revenue, units sold, net profit, profit margin with YoY % change
- **Dark mode UI** — slate/indigo palette
- **API Integration Ready** — instructions for swapping in real data

---

## Project Structure (Atomic Design)

```
components/
├── atoms/
│   ├── Badge.tsx
│   ├── Button.tsx
│   ├── Card.tsx
│   └── Input.tsx
├── molecules/
│   ├── ChartTypeSelector.tsx
│   ├── ThresholdFilter.tsx
│   ├── YearSelector.tsx
│   └── StatCard.tsx
├── organisms/
│   ├── ChartPanel.tsx
│   ├── CategoryBreakdown.tsx
│   ├── DashboardHeader.tsx
│   ├── SalesChart.tsx
│   ├── StatsGrid.tsx
│   ├── TopMonths.tsx
│   └── YearComparison.tsx
└── templates/
    └── DashboardTemplate.tsx

app/
├── dashboard/page.tsx
├── layout.tsx
└── page.tsx

lib/
├── salesData.ts
└── utils.ts

types/
└── sales.ts
```

---

## Getting Started

### Prerequisites

- Node.js 18+

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/sales-dashboard.git
cd sales-dashboard
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:3000 — redirects to /dashboard.

### Production Build

```bash
npm run build
npm start
```

---

## Deployment

### Vercel (recommended)

1. Push to GitHub
2. Go to vercel.com → New Project → Import your repo
3. Framework: Next.js (auto-detected)
4. Click Deploy

### Render

1. Push to GitHub
2. Go to render.com → New Web Service → Connect repo
3. Build command: `npm run build`
4. Start command: `npm start`
5. Environment: Node

---

## API Integration

Replace mock data in `lib/salesData.ts` with a real fetch:

```ts
export async function fetchSalesData(year: number): Promise<YearlySales> {
  const res = await fetch(`https://your-api.com/sales?year=${year}`);
  return res.json();
}
```

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 15/16 | React framework (App Router) |
| TypeScript 5 | Type safety |
| Tailwind CSS 4 | Utility styling |
| Recharts 2 | Charts |
| Lucide React | Icons |

---

## Data Source

Mock data inspired by the Sample Superstore dataset from Kaggle.
Categories: Technology, Furniture, Office Supplies, Clothing.

## License

MIT
