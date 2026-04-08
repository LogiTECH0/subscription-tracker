import type { Subscription } from "../types/subscription";

export function calcMonthlyCost(subs: Subscription[]) {
  return subs.reduce((sum, s) => {
    if (s.billingCycle === "yearly") {
      return sum + s.price / 12;
    }
    return sum + s.price;
  }, 0);
}

export function calcMonthlyCostByCurrency(subs: Subscription[]): Record<string, number> {
  return subs.reduce((totals, s) => {
    const monthlyPrice = s.billingCycle === "yearly" ? s.price / 12 : s.price;
    totals[s.currency] = (totals[s.currency] || 0) + monthlyPrice;
    return totals;
  }, {} as Record<string, number>);
}