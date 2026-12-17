// One function, every type. T is a placeholder the compiler fills in.
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const categories = ["food", "travel", "tools"];
const amounts = [42, 68, 180];

console.log(first(categories)?.toUpperCase());
console.log(first(amounts)?.toFixed(2));
