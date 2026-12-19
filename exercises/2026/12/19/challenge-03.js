// See README.md for challenge requirements.

export function updateProductQuantity(product, newQuantity) {
  return {
    ...product,
    quantity: newQuantity,
  };
}
