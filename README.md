# TypeScript for JavaScript Developers - Typed Expense Tracker

The full-course project from Simplified Dev Code Camp. It starts
from a real JavaScript bug (a string amount turns the total into
"4268180") and rebuilds the same app in TypeScript so the compiler
catches that bug before the program runs.

## What you learn

- Union types (`type Category = "food" | "travel" | ...`)
- Interfaces and optional properties
- `Omit` for derived types
- Classes with `private` state and `readonly` returns
- `Record<Category, number>` for exhaustive objects
- The `never` type for exhaustive switch checks
- `unknown` + type guards for data from outside (JSON, APIs)
- Generics (`first<T>(items: T[])`)
- Strict mode, and why you keep it on

## Run it

```bash
npm install
npm run dev        # compile with tsc, then run dist/main.js
node bug.js        # the original JavaScript bug, for comparison
```

## Files

- `bug.js` - plain JavaScript version that silently breaks
- `src/types.ts` - Category union, Expense interface, NewExpense
- `src/store.ts` - typed ExpenseStore class
- `src/report.ts` - totals by category, labels, money formatting
- `src/parse.ts` - unknown JSON in, validated expense or null out
- `src/main.ts` - wires it together, imports simulated API data
- `generics.ts` - the bonus generics demo

Try it yourself: change an amount in `src/main.ts` to a string,
run `npx tsc`, and watch the compiler catch what JavaScript hid.
