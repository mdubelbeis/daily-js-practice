// See README.md for challenge requirements.

export function deliveryCitiesMatch(delivery) {
  const { shipping, billing } = delivery;
  return shipping.city === billing.city;
}
