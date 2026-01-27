
const products = [
  { name: "Wireless Headphones", price: 129.99, category: "electronics" },
  { name: "Cotton T-Shirt", price: 24.99, category: "clothing" },
  { name: "Bluetooth Speaker", price: 89.99, category: "electronics" },
  { name: "Denim Jeans", price: 59.99, category: "clothing" }
];

const grid = document.getElementById("productGrid");
const filterSelect = document.getElementById("filterSelect");


function createCard(p) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="title">${p.name}</div>
    <div class="price">$${p.price.toFixed(2)}</div>
    <span class="tag ${p.category}">${p.category}</span>
  `;

  return card;
}


function renderProducts(list) {
  grid.innerHTML = "";
  list.forEach(p => grid.appendChild(createCard(p)));
}

function filterByCategory(category) {
  if (category === "all") return products;
  return products.filter(p => p.category === category);
}


function handleFilterChange() {
  const selected = filterSelect.value;
  const filtered = filterByCategory(selected);
  renderProducts(filtered);
}

filterSelect.addEventListener("change", handleFilterChange);


renderProducts(products);
