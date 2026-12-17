// Plain JavaScript: no types, no warnings.
const expenses = [];

function addExpense(title, amount, category) {
  expenses.push({ title, amount, category });
}

addExpense("Team lunch", 42, "food");
addExpense("Train ticket", "68", "travel"); // string, not a number!
addExpense("Hotel", 180, "travel");

const total = expenses.reduce((sum, e) => sum + e.amount, 0);
console.log("Total spent:", total);
console.log("Type of total:", typeof total);
