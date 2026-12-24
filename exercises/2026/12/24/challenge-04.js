// See README.md for challenge requirements.

export function listAvailableRooms(rooms) {
  return rooms.filter((room) => room.available);
}
