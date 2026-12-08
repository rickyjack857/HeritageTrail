import { describe, expect, it } from "vitest";
import { calculateVisitBill } from "@/data/heritage-sites";
import { formatINR } from "@/lib/calculation";

describe("Indian currency formatting", () => {
  it("formats amounts with the rupee symbol and Indian digit grouping", () => {
    expect(formatINR(510)).toBe("₹510.00");
    expect(formatINR(118000)).toBe("₹1,18,000.00");
    expect(formatINR(139240)).toBe("₹1,39,240.00");
    expect(formatINR(0)).toBe("₹0.00");
  });
});

describe("HeritageTrail visit billing calculation", () => {
  it("calculates pass totals, 18% demo GST, and grand total accurately", () => {
    // 2 Adult (200) + 1 Student (50) + 1 Local Guide (200) + 2 Audio Guide (60) = 510
    // GST 18% = 91.80 -> Grand total = 601.80
    const result = calculateVisitBill({
      "HT-01": 2,
      "HT-02": 1,
      "HT-03": 1,
      "HT-04": 2,
    });

    expect(result.lineTotals["HT-01"]).toBe(200);
    expect(result.lineTotals["HT-02"]).toBe(50);
    expect(result.lineTotals["HT-03"]).toBe(200);
    expect(result.lineTotals["HT-04"]).toBe(60);
    expect(result.subtotal).toBe(510);
    expect(result.tax).toBe(91.8);
    expect(result.grandTotal).toBe(601.8);
  });

  it("clamps negative and non-numeric quantities to zero", () => {
    const result = calculateVisitBill({
      "HT-01": -3,
      "HT-02": Number.NaN,
    });

    expect(result.subtotal).toBe(0);
    expect(result.tax).toBe(0);
    expect(result.grandTotal).toBe(0);
  });
});