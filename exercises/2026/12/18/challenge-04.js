// See README.md for challenge requirements.

export function countTicketsByPriority(tickets, priority) {
  return tickets.filter((ticket) => ticket.priority === priority).length;
}
