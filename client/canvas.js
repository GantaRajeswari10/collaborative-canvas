function initCanvas(socket) {
  const canvas = document.getElementById('board');
  const ctx = canvas.getContext('2d');
  canvas.width = 800;
  canvas.height = 500;

  let drawing = false;
  let prevX = 0, prevY = 0;
  let color = document.getElementById('colorPicker').value;
  let width = document.getElementById('brushSize').value;
  let strokes = [];

  const drawLine = (x0, y0, x1, y1, color, width) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  };

  const refreshCanvas = (allStrokes) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    allStrokes.forEach((s) => drawLine(s.x0, s.y0, s.x1, s.y1, s.color, s.width));
  };

  const showCursor = (data) => {
    let el = document.getElementById(data.id);
    if (!el) {
      el = document.createElement('div');
      el.id = data.id;
      el.className = 'cursor';
      el.style.color = data.color;
      el.textContent = '⬤';
      document.body.appendChild(el);
    }
    el.style.left = data.x + 'px';
    el.style.top = data.y + 'px';
  };

  const updateUserList = (users) => {
    const div = document.getElementById('userList');
    div.innerHTML = "Online Users:<br>" + users.map(u => `<span style="color:${u.color}">${u.id}</span>`).join("<br>");
  };

  const initCanvasState = (allStrokes) => {
    refreshCanvas(allStrokes);
  };

  setupSocket(socket, drawLine, refreshCanvas, showCursor, updateUserList, initCanvasState);

  // Drawing Events
  canvas.addEventListener('mousedown', (e) => {
    drawing = true;
    [prevX, prevY] = [e.offsetX, e.offsetY];
  });

  canvas.addEventListener('mousemove', (e) => {
    if (drawing) {
      const x = e.offsetX;
      const y = e.offsetY;
      drawLine(prevX, prevY, x, y, color, width);
      socket.emit('drawing', { x0: prevX, y0: prevY, x1: x, y1: y, color, width });
      [prevX, prevY] = [x, y];
    }
    socket.emit('cursor-move', { x: e.pageX, y: e.pageY, color });
  });

  canvas.addEventListener('mouseup', () => (drawing = false));
  canvas.addEventListener('mouseout', () => (drawing = false));

  document.getElementById('colorPicker').addEventListener('change', (e) => color = e.target.value);
  document.getElementById('brushSize').addEventListener('change', (e) => width = e.target.value);

  document.getElementById('undo').addEventListener('click', () => socket.emit('undo'));
  document.getElementById('clear').addEventListener('click', () => socket.emit('clear'));
}
