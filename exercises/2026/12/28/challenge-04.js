// See README.md for challenge requirements.

export function updateDeliveryCity(delivery, newCity) {
  const { address } = delivery;

  return { ...delivery, address: { ...address, city: newCity } };
}
