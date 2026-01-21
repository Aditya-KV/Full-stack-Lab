const textarea = document.getElementById("message");
const counter = document.getElementById("counter");
const max = 150;

function updateCount() {
  const len = textarea.value.length;
  counter.textContent = `${len}/${max}`;

  counter.classList.remove("warn", "danger");
  if (len >= max - 20 && len < max) counter.classList.add("warn");
  if (len === max) counter.classList.add("danger");
}

textarea.addEventListener("input", updateCount);
updateCount();
