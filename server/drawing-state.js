const roomData = {};

function ensureRoom(roomId) {
  if (!roomData[roomId]) {
    roomData[roomId] = { strokes: [], undone: [] };
  }
  return roomData[roomId];
}

function addStroke(roomId, stroke) {
  const room = ensureRoom(roomId);
  room.strokes.push(stroke);
  room.undone = [];
}

function undoStroke(roomId) {
  const room = ensureRoom(roomId);
  const stroke = room.strokes.pop();
  if (stroke) room.undone.push(stroke);
  return stroke;
}

function redoStroke(roomId) {
  const room = ensureRoom(roomId);
  const stroke = room.undone.pop();
  if (stroke) room.strokes.push(stroke);
  return stroke;
}

function getStrokes(roomId) {
  return ensureRoom(roomId).strokes;
}

module.exports = { addStroke, undoStroke, redoStroke, getStrokes };
