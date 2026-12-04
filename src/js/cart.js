import { getLocalStorage, loadHeaderFooter } from "./utils.mjs";
import ShoppingCart from "./ShoppingCart.mjs";

loadHeaderFooter();

const cart = new ShoppingCart("so-cart", document.querySelector(".product-list"));
cart.init();

// Total $ in cart
function updateTotal() {
  const cartItems = getLocalStorage("so-cart") || [];

  document
    .querySelector(".cart-footer")
    .classList.toggle("hide", cartItems.length === 0);

  const total = cartItems.reduce(
    (sum, item) => sum + item.FinalPrice * (item.quantity ?? 1),
    0,
  );

  document.querySelector(".cart-total").textContent = `$${total.toFixed(2)}`;
}

updateTotal();
