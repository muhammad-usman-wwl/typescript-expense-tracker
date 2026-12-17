import { Category, NewExpense } from "./types";

const CATEGORIES: Category[] = ["food", "travel", "tools", "other"];

function isCategory(value: unknown): value is Category {
  return typeof value === "string" && CATEGORIES.includes(value as Category);
}

// Data from outside (JSON, APIs, files) starts as unknown.
// We earn the right to call it NewExpense by checking every field.
export function parseExpense(raw: unknown): NewExpense | null {
  if (typeof raw !== "object" || raw === null) return null;
  const obj = raw as Record<string, unknown>;
  if (typeof obj.title !== "string") return null;
  if (typeof obj.amount !== "number") return null;
  if (!isCategory(obj.category)) return null;
  return { title: obj.title, amount: obj.amount, category: obj.category };
}
