let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({name, price});
  total += price;
  renderCart();
}

function renderCart() {
  let list = document.getElementById("cart-items");
  let totalEl = document.getElementById("total");

  list.innerHTML = "";

  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = item.name + " - ₹" + item.price;
    list.appendChild(li);
  });

  totalEl.textContent = "Total: ₹" + total;
}

function toggleCart() {
  document.getElementById("cart").classList.toggle("active");
}

function toggleMenu() {
  document.getElementById("nav").classList.toggle("active");
}