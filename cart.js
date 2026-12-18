
const CART_KEY = "roseValeCart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();

  const totalItems = cart.reduce((total, item) => {
    return total + Number(item.quantity || 0);
  }, 0);

  document.querySelectorAll(".cart-count").forEach(count => {
    count.textContent = totalItems;
  });
}

function addToCart(name, price) {
  const cart = getCart();

  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      name: name,
      price: Number(price),
      quantity: 1
    });
  }

  saveCart(cart);
}

document.addEventListener("click", function(event) {
  const button = event.target.closest(".add-to-cart");

  if (!button) return;

  const name = button.dataset.name;
  const price = button.dataset.price;

  if (!name || !Number.isFinite(Number(price))) return;

  addToCart(name, price);

  button.textContent = "Added!";

  updateCartCount();
});

document.addEventListener("DOMContentLoaded", updateCartCount);
