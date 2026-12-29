// See README.md for challenge requirements.

export function createStockSummary(productName, quantity) {
  return {
    name: productName,
    inStock: quantity > 0,
  };
}
