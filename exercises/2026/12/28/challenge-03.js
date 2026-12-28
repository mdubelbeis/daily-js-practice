// See README.md for challenge requirements.

export function findLowStockProduct(products, limit) {
  return products.find((product) => product.quantity < limit)?.name ?? null;
}
