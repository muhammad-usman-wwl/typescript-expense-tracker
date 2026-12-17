// One source of truth for the shapes in this app.

export type Category = "food" | "travel" | "tools" | "other";

export interface Expense {
  id: number;
  title: string;
  amount: number; // dollars, always a number
  category: Category;
  note?: string; // optional property
}

export type NewExpense = Omit<Expense, "id">;
