const rooms = {};

function addUserToRoom(roomId, socketId) {
  if (!rooms[roomId]) rooms[roomId] = { users: [] };
  rooms[roomId].users.push({ id: socketId, name: `User-${socketId.slice(0, 4)}` });
}

function removeUserFromRoom(roomId, socketId) {
  if (!rooms[roomId]) return;
  rooms[roomId].users = rooms[roomId].users.filter((u) => u.id !== socketId);
}

function getUsersInRoom(roomId) {
  return rooms[roomId] ? rooms[roomId].users : [];
}

module.exports = { addUserToRoom, removeUserFromRoom, getUsersInRoom };
