import { Calculator, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BILLING_ITEMS, calculateVisitBill } from "@/data/heritage-sites";
import { formatINR } from "@/lib/calculation";

const INITIAL_QTY: Record<string, number> = {
  "HT-01": 0,
  "HT-02": 0,
  "HT-03": 0,
  "HT-04": 0,
};

type Bill = ReturnType<typeof calculateVisitBill>;

export function VisitBillingCalculator() {
  const [quantities, setQuantities] = useState<Record<string, number>>({ ...INITIAL_QTY });
  const [bill, setBill] = useState<Bill | null>(null);

  const updateQty = (id: string, raw: string) => {
    const parsed = Number(raw);
    const safe = !Number.isFinite(parsed) || parsed < 0 ? 0 : parsed;
    setQuantities((prev) => ({ ...prev, [id]: safe }));
    // Any change makes the previous estimate stale: amounts reappear only on Calculate Bill.
    setBill(null);
  };

  const handleCalculate = () => {
    setBill(calculateVisitBill(quantities));
  };

  const resetBill = () => {
    setQuantities({ ...INITIAL_QTY });
    setBill(null);
  };

  return (
    <section className="rounded-lg border border-border bg-card p-6 shadow-xs sm:p-8" aria-labelledby="billing-heading">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="heritage-eyebrow">Estimate Passes & Services</p>
          <h2 id="billing-heading" className="mt-1 text-3xl font-semibold text-foreground">
            Heritage Visit Billing Calculator
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter your pass and guide quantities, then press Calculate Bill. The amount is then shown in
            Indian currency (₹) using the sample tariffs and an 18% demo GST rate.
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={resetBill}>
          <RotateCcw className="h-3.5 w-3.5" />
          Clear
        </Button>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/70 text-xs uppercase tracking-wider text-primary">
              <th className="px-3 py-3 font-semibold">Item ID</th>
              <th className="px-3 py-3 font-semibold">Pass / Service</th>
              <th className="px-3 py-3 font-semibold">Price (₹)</th>
              <th className="px-3 py-3 font-semibold">Quantity</th>
              <th className="px-3 py-3 text-right font-semibold">Item Total (₹)</th>
            </tr>
          </thead>
          <tbody>
            {BILLING_ITEMS.map((item) => (
              <tr key={item.id} className="border-b border-border">
                <td className="px-3 py-3 font-mono text-xs text-muted-foreground">{item.id}</td>
                <td className="px-3 py-3">
                  <p className="font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.note}</p>
                </td>
                <td className="px-3 py-3 font-medium">₹{item.price}</td>
                <td className="px-3 py-3">
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={quantities[item.id] ?? 0}
                    onChange={(e) => updateQty(item.id, e.target.value)}
                    aria-label={`Quantity for ${item.label}`}
                    className="heritage-field w-20 py-1.5 text-center"
                  />
                </td>
                <td className="px-3 py-3 text-right font-medium text-foreground">
                  {bill ? formatINR(bill.lineTotals[item.id] ?? 0) : <span className="text-muted-foreground">—</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex justify-end">
        <Button type="button" onClick={handleCalculate}>
          <Calculator className="h-4 w-4" /> Calculate Bill
        </Button>
      </div>

      <div
        className="mt-6 ml-auto max-w-sm rounded-md border border-border bg-secondary/50 p-5"
        aria-live="polite"
      >
        <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <Calculator className="h-4 w-4 text-primary" />
          Billing Summary
        </h3>

        {bill ? (
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span className="font-medium text-foreground">{formatINR(bill.subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>GST (18% demo rate)</span>
              <span className="font-medium text-foreground">{formatINR(bill.tax)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-semibold text-primary">
              <span>Final Total</span>
              <span>{formatINR(bill.grandTotal)}</span>
            </div>
          </div>
        ) : (
          <p className="mt-3 text-sm text-muted-foreground">
            Amount hidden. Press <span className="font-semibold text-foreground">Calculate Bill</span> to see
            the bill amount in Indian currency (₹).
          </p>
        )}

        <p className="mt-3 text-xs text-muted-foreground">
          Simulated estimate only. No online payment is collected.
        </p>
      </div>
    </section>
  );
}
