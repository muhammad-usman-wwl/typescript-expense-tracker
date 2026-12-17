import { Category, Expense } from "./types";

export function totalsByCategory(
  expenses: readonly Expense[]
): Record<Category, number> {
  const totals: Record<Category, number> = {
    food: 0,
    travel: 0,
    tools: 0,
    other: 0,
  };
  for (const e of expenses) {
    totals[e.category] += e.amount;
  }
  return totals;
}

export function label(category: Category): string {
  switch (category) {
    case "food":
      return "Food and drink";
    case "travel":
      return "Travel";
    case "tools":
      return "Tools and software";
    case "other":
      return "Other";
    default: {
      const neverCheck: never = category;
      return neverCheck;
    }
  }
}

export function money(amount: number): string {
  return "$" + amount.toFixed(2);
}
