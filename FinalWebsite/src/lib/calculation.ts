// Adapted from the supplied calculation.js: the same arithmetic, without DOM mutation.
export const TAX_RATE = 0.18;

export function calculateBill(items: readonly { id: string; price: number }[], quantities: Record<string, number>) {
  const lineTotals: Record<string, number> = {};
  let subtotal = 0;
  for (const item of items) {
    const raw = quantities[item.id] ?? 0;
    const quantity = Number.isFinite(raw) && raw >= 0 ? raw : 0;
    const itemTotal = item.price * quantity;
    lineTotals[item.id] = itemTotal;
    subtotal += itemTotal;
  }
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  const grandTotal = Math.round((subtotal + tax) * 100) / 100;
  return { lineTotals, subtotal, tax, grandTotal };
}

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// Indian digit grouping: 118000 -> "₹1,18,000.00"
export function formatINR(amount: number) {
  return inrFormatter.format(Number.isFinite(amount) ? amount : 0);
}
