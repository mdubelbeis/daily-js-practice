// See README.md for challenge requirements.

export function sortInventoryByQuantity(items) {
  return items.toSorted((a, b) => b.quantity - a.quantity);
}
