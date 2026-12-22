// See README.md for challenge requirements.

export function findSupportTicket(tickets, ticketId) {
  return tickets.find((ticket) => ticket.id === ticketId) ?? null;
}
