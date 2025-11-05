const socket = io();


let strokes = [];

socket.on("init", (data) => {
  strokes = data.strokes || [];
  redrawCanvas();
});

socket.on("draw", (stroke) => {
  strokes.push(stroke);
  drawStroke(stroke);
});

socket.on("undo", (stroke) => {
  if (strokes.length > 0) {
    strokes.pop();
    redrawCanvas();
  }
});

socket.on("redo", (stroke) => {
  if (stroke) {
    strokes.push(stroke);
    drawStroke(stroke);
  }
});

socket.on("clear", () => {
  strokes = [];
  clearCanvas();
});


function sendStroke(stroke) {
  socket.emit("draw", stroke);
}


function sendUndo() {
  socket.emit("undo");
}

function sendRedo() {
  socket.emit("redo");
}

function sendClear() {
  socket.emit("clear");
}
