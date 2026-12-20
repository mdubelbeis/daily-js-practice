// See README.md for challenge requirements.

export function totalItemsInStock(inventory) {
  return inventory.reduce((acc, curr) => acc + curr.quantity, 0);
}
