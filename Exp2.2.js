const svg = document.getElementById("canvas");
const colorInput = document.getElementById("color");
const undoBtn = document.getElementById("undo");
const clearBtn = document.getElementById("clear");
const countEl = document.getElementById("count");

let circles = [];

// convert mouse point to SVG viewBox coordinates
function getPoint(e) {
  const rect = svg.getBoundingClientRect();
  const x = (e.clientX - rect.left) * (800 / rect.width);
  const y = (e.clientY - rect.top) * (450 / rect.height);
  return { x, y };
}

function updateCount() {
  countEl.textContent = circles.length;
}

// click to draw a circle
svg.addEventListener("click", (e) => {
  const p = getPoint(e);

  const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  c.setAttribute("cx", p.x);
  c.setAttribute("cy", p.y);
  c.setAttribute("r", 14);                 // fixed size (simple)
  c.setAttribute("fill", colorInput.value);

  svg.appendChild(c);
  circles.push(c);
  updateCount();
});

// undo last circle
undoBtn.addEventListener("click", () => {
  const last = circles.pop();
  if (last) last.remove();
  updateCount();
});

// clear all circles
clearBtn.addEventListener("click", () => {
  circles.forEach(c => c.remove());
  circles = [];
  updateCount();
});

updateCount();
