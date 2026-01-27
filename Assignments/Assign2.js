/* ---------- Task 1: Image Gallery ---------- */

function changeImage(img) {
  const preview = document.getElementById("previewImg");
  preview.src = img.src;

  const thumbs = document.querySelectorAll(".thumbnails img");
  thumbs.forEach(t => t.classList.remove("active"));

  img.classList.add("active");
}

/* ---------- Task 2: Dynamic Table ---------- */

function addRow() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const course = document.getElementById("course").value;

  if (name === "" || age === "" || course === "") {
    alert("Please fill all fields");
    return;
  }

  const table = document.getElementById("dataTable");
  const row = table.insertRow();

  row.insertCell(0).innerText = name;
  row.insertCell(1).innerText = age;
  row.insertCell(2).innerText = course;

  const actionCell = row.insertCell(3);
  const btn = document.createElement("button");
  btn.innerText = "Delete";
  btn.className = "delete-btn";
  btn.onclick = () => row.remove();
  actionCell.appendChild(btn);

  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("course").value = "";
}
