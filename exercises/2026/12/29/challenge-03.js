// See README.md for challenge requirements.

export function pricesBelowLimit(prices, limit) {
  return prices.filter((price) => price < limit);
}
