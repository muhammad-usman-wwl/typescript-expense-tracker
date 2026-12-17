import { Expense, NewExpense, Category } from "./types";

export class ExpenseStore {
  private items: Expense[] = [];
  private nextId = 1;

  add(data: NewExpense): Expense {
    const expense: Expense = { id: this.nextId++, ...data };
    this.items.push(expense);
    return expense;
  }

  all(): readonly Expense[] {
    return this.items;
  }

  byCategory(category: Category): Expense[] {
    return this.items.filter((e) => e.category === category);
  }

  total(): number {
    return this.items.reduce((sum, e) => sum + e.amount, 0);
  }
}
