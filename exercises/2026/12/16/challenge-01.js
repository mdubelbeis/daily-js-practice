// See README.md for challenge requirements.

export function normalizeRestockRequests(requests) {
  const normalizedList = requests
    .map((req) => {
      return {
        sku: req.sku.trim().toUpperCase(),
        quantity: req.quantity,
      };
    })
    .filter((obj) => obj.sku && obj.quantity > 0);

  const data = [];

  normalizedList.forEach((obj) => {
    const { sku, quantity } = obj;

    const editObject = data.find((obj) => obj.sku === sku);

    if (editObject) {
      editObject.quantity += quantity;
    } else {
      data.push({ sku: sku, quantity: quantity });
    }
  });

  return data;
}
