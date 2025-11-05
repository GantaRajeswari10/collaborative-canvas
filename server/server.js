const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const { addUserToRoom, removeUserFromRoom, getUsersInRoom } = require("./room");
const { addStroke, undoStroke, redoStroke, getStrokes } = require("./drawing-state");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = 3000;

app.use(express.static(path.join(__dirname, "../client")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  const roomId = "default";
  addUserToRoom(roomId, socket.id);

  const strokes = getStrokes(roomId);
  const users = getUsersInRoom(roomId);

  socket.emit("init", { strokes, users });
  io.emit("userUpdate", users);

  socket.on("draw", (stroke) => {
    addStroke(roomId, stroke);
    io.emit("draw", stroke);
  });

  socket.on("undo", () => {
    const stroke = undoStroke(roomId);
    io.emit("undo", stroke);
  });

  socket.on("redo", () => {
    const stroke = redoStroke(roomId);
    io.emit("redo", stroke);
  });

  socket.on("clear", () => {
    io.emit("clear");
  });

  
  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
    removeUserFromRoom(roomId, socket.id);
    io.emit("userUpdate", getUsersInRoom(roomId));
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
