const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let drawing = false;
let currentStroke = [];

function startDrawing(e) {
  drawing = true;
  currentStroke = [{ x: e.clientX, y: e.clientY }];
}

function draw(e) {
  if (!drawing) return;
  const point = { x: e.clientX, y: e.clientY };
  currentStroke.push(point);
  drawStrokeSegment(currentStroke);
}

function stopDrawing() {
  if (!drawing) return;
  drawing = false;
  sendStroke(currentStroke);
}

function drawStrokeSegment(stroke) {
  if (stroke.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(stroke[stroke.length - 2].x, stroke[stroke.length - 2].y);
  ctx.lineTo(stroke[stroke.length - 1].x, stroke[stroke.length - 1].y);
  ctx.stroke();
}

function drawStroke(stroke) {
  ctx.beginPath();
  for (let i = 1; i < stroke.length; i++) {
    ctx.moveTo(stroke[i - 1].x, stroke[i - 1].y);
    ctx.lineTo(stroke[i].x, stroke[i].y);
  }
  ctx.stroke();
}

function redrawCanvas() {
  clearCanvas();
  strokes.forEach(drawStroke);
}

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}


function useEraser() {
  ctx.strokeStyle = "white";
  ctx.lineWidth = 20;
}

function usePen() {
  ctx.strokeStyle = "black";
  ctx.lineWidth = 2;
}


document.getElementById("undoBtn").onclick = () => sendUndo();
document.getElementById("redoBtn").onclick = () => sendRedo();
document.getElementById("clearBtn").onclick = () => sendClear();
document.getElementById("eraserBtn").onclick = useEraser;
document.getElementById("penBtn").onclick = usePen;

canvas.addEventListener("mousedown", startDrawing);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseup", stopDrawing);
canvas.addEventListener("mouseleave", stopDrawing);
