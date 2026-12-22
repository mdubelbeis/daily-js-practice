// See README.md for challenge requirements.

export function updateShipmentStatus(shipment, newStatus) {
  return { ...shipment, status: newStatus };
}
