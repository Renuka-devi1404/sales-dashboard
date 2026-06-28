export const formatCurrency = (value: number): string =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);

export const formatNumber = (value: number): string =>
  new Intl.NumberFormat("en-US", { notation: "compact" }).format(value);

export const formatFullCurrency = (value: number): string =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

export const getPctChange = (current: number, previous: number): number =>
  previous === 0 ? 0 : ((current - previous) / previous) * 100;
