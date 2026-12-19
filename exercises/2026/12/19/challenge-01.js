// See README.md for challenge requirements.

export function listActiveProductNames(products) {
  return (
    products
      .filter((product) => product.status === "active")
      .map((product) => product.name) || []
  );
}
