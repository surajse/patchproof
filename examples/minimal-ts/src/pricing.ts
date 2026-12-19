export function applyBulkDiscount(amount: number): number {
  if (amount >= 100) {
    return amount * 0.9;
  }
  return amount;
}
