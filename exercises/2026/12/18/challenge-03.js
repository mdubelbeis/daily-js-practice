// See README.md for challenge requirements.

export function totalInventoryQuantity(items) {
  return items.reduce((acc, curr) => curr.quantity + acc, 0);
}
