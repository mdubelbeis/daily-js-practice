// See README.md for challenge requirements.

export function countOrdersByStatus(orders, status) {
  return orders.filter((order) => order.status === status).length;
}
