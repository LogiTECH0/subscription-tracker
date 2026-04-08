export type Subscription = {
  id: string;
  name: string;
  price: number;
  currency: "USD" | "EUR" | "UAH";
  billingCycle: "monthly" | "yearly";
  nextPaymentDate: string;
  category: "entertainment" | "tools" | "education" | "other";
};