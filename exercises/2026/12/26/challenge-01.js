// See README.md for challenge requirements.

export function getProductPrefix(productCode) {
  return productCode.length >= 3 ? productCode.slice(0, 3) : productCode;
}
