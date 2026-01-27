const svg = document.getElementById("canvas");
const colorInput = document.getElementById("color");
const undoBtn = document.getElementById("undo");
const clearBtn = document.getElementById("clear");
const countEl = document.getElementById("count");

const VB_W = 800;
const VB_H = 450;

let circles = [];

function updateCount() {
  countEl.textContent = circles.length;
}

// Convert click position to SVG viewBox coordinates
function getSvgPoint(e) {
  const rect = svg.getBoundingClientRect();

  const xInSvg = e.clientX - rect.left;
  const yInSvg = e.clientY - rect.top;

  const x = (xInSvg / rect.width) * VB_W;
  const y = (yInSvg / rect.height) * VB_H;

  return { x, y };
}

// Draw circle
function addCircle(x, y) {
  const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  c.setAttribute("cx", x);
  c.setAttribute("cy", y);
  c.setAttribute("r", 14); // fixed radius (simple)
  c.setAttribute("fill", colorInput.value);

  svg.appendChild(c);
  circles.push(c);
  updateCount();
}

// Click event
svg.addEventListener("click", (e) => {
  const { x, y } = getSvgPoint(e);
  addCircle(x, y);
});

// Undo
undoBtn.addEventListener("click", () => {
  if (circles.length === 0) return;
  const last = circles.pop();
  last.remove();
  updateCount();
});

// Clear
clearBtn.addEventListener("click", () => {
  circles.forEach(c => c.remove());
  circles = [];
  updateCount();
});

updateCount();
