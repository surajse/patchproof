import { describe, expect, it } from "vitest";
import { applyBulkDiscount } from "./pricing.js";

describe("applyBulkDiscount", () => {
  it("does not discount small orders", () => {
    expect(applyBulkDiscount(50)).toBe(50);
  });

  it("discounts large orders", () => {
    expect(applyBulkDiscount(200)).toBe(180);
  });
});
