// See README.md for challenge requirements.

export function countUnreadMessages(messages) {
  return messages.filter((msg) => !msg.read).length;
}
