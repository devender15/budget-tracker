/**
 * Money + date formatting, tuned for the Indian market.
 *
 * Indian grouping uses the lakh/crore system: ₹12,34,567.89 — the first group
 * from the right is 3 digits, then groups of 2. Intl handles this with the
 * `en-IN` locale.
 */

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const inrWhole = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** ₹12,34,567.89 */
export function formatMoney(amount: number, { whole = false } = {}): string {
  return (whole ? inrWhole : inr).format(amount);
}

/** Compact form for tight spaces: ₹12.3L, ₹1.2Cr, ₹45K. */
export function formatMoneyCompact(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(2)}Cr`;
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(2)}L`;
  if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(1)}K`;
  return `${sign}₹${abs.toFixed(0)}`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}
