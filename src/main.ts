import { ExpenseStore } from "./store";
import { totalsByCategory, label, money } from "./report";
import { parseExpense } from "./parse";

const store = new ExpenseStore();
store.add({ title: "Team lunch", amount: 42, category: "food" });
store.add({ title: "Train ticket", amount: 68, category: "travel" });
store.add({ title: "Hotel", amount: 180, category: "travel" });
store.add({ title: "Code editor license", amount: 99, category: "tools" });

// Simulated JSON from an API: one good row, one broken row.
const incoming: unknown = JSON.parse(
  '[{"title":"Coffee","amount":6,"category":"food"},' +
    '{"title":"Taxi","amount":"25","category":"travel"}]'
);
if (Array.isArray(incoming)) {
  for (const row of incoming) {
    const parsed = parseExpense(row);
    if (parsed) {
      store.add(parsed);
      console.log("Imported:", parsed.title);
    } else {
      console.log("Rejected broken row:", JSON.stringify(row));
    }
  }
}

console.log("\nExpenses:");
for (const e of store.all()) {
  console.log(`  #${e.id} ${e.title} - ${money(e.amount)} (${label(e.category)})`);
}

console.log("\nTotals by category:");
const totals = totalsByCategory(store.all());
for (const key of Object.keys(totals) as (keyof typeof totals)[]) {
  console.log(`  ${label(key)}: ${money(totals[key])}`);
}
console.log("\nGrand total:", money(store.total()));
