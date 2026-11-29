
function displayCart() {
  const cart = getCart();

  const cartContent = document.getElementById("cart-content");
  const cartSummary = document.getElementById("cart-summary");
  const totalDisplay = document.getElementById("cart-total");

  if (!cartContent || !cartSummary || !totalDisplay) return;

  if (cart.length === 0) {
    cartContent.innerHTML = `
      <div class="empty-cart">
        <h2>Your cart is empty!</h2>
        <p>Looks like you haven't added anything yet.</p>

        <a href="shop.html" class="cart-button">
          Explore the Shop
        </a>
      </div>
    `;

    cartSummary.hidden = true;
    return;
  }

  cartSummary.hidden = false;
  cartContent.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    const itemPrice = Number(item.price);
    const itemQuantity = Number(item.quantity);

    total += itemPrice * itemQuantity;

    const itemElement = document.createElement("div");
    itemElement.className = "cart-item";

    const details = document.createElement("div");

    const name = document.createElement("h3");
    name.textContent = item.name;

    const price = document.createElement("p");
    price.textContent = `$${itemPrice.toFixed(2)} each`;

    details.append(name, price);

    const quantity = document.createElement("p");
    quantity.textContent = `Quantity: ${itemQuantity}`;

    const decrease = document.createElement("button");
    decrease.textContent = "-";
    decrease.type = "button";
    decrease.setAttribute("aria-label", `Decrease ${item.name} quantity`);
    decrease.addEventListener("click", () => changeQuantity(index, -1));

    const increase = document.createElement("button");
    increase.textContent = "+";
    increase.type = "button";
    increase.setAttribute("aria-label", `Increase ${item.name} quantity`);
    increase.addEventListener("click", () => changeQuantity(index, 1));

    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.type = "button";
    remove.addEventListener("click", () => removeItem(index));

    const controls = document.createElement("div");
    controls.className = "cart-controls";
    controls.append(decrease, increase, remove);

    itemElement.append(details, quantity, controls);
    cartContent.appendChild(itemElement);
  });

  totalDisplay.textContent = `$${total.toFixed(2)}`;

  updateCartCount();
}

function changeQuantity(index, amount) {
  const cart = getCart();

  if (!cart[index]) return;

  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart(cart);
  displayCart();
}

function removeItem(index) {
  const cart = getCart();

  cart.splice(index, 1);

  saveCart(cart);
  displayCart();
}

document.addEventListener("DOMContentLoaded", function() {
  displayCart();

  const clearButton = document.getElementById("clear-cart");

  if (clearButton) {
    clearButton.addEventListener("click", function() {
      saveCart([]);
      displayCart();
    });
  }
});
