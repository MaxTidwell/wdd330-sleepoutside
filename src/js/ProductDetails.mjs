import {
  alertMessage,
  getLocalStorage,
  setLocalStorage,
  updateCartCount,
} from "./utils.mjs";

export default class ProductDetails {

  constructor(productId, dataSource) {
    this.productId = productId;
    this.product = {};
    this.dataSource = dataSource;
  }

  async init() {
    if (!this.productId) {
      throw new Error("A product ID is required in the page URL.");
    }

    this.product = await this.dataSource.findProductById(this.productId);
    this.renderProductDetails();
    document
      .getElementById("add-to-Cart")
      .addEventListener("click", this.addProductToCart.bind(this));
  }

  addProductToCart() {
    const cartItems = getLocalStorage("so-cart") || [];
    
    // Duplicate Items in cart
    const existingItem = cartItems.find(item => item.Id === this.product.Id);
    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) +1;
    } else {
      cartItems.push(this.product);
    }
    setLocalStorage("so-cart", cartItems);
    updateCartCount(cartItems);
    animateCart();
    alertMessage(`${this.product.Name} added to your cart.`, false);
  }

  renderProductDetails() {
    productDetailsTemplate(this.product);
  }
}

function productDetailsTemplate(product) {
  document.querySelector("h2").textContent = "Product Details";
  document.querySelector("#productBrand").textContent = product.Brand.Name;
  document.querySelector("#productName").textContent = product.NameWithoutBrand;

  const productImage = document.querySelector("#productImage");
  productImage.src =
    product.Images?.PrimaryLarge ||
    product.Images?.PrimaryMedium ||
    product.Image;
  productImage.alt = product.Name;

  document.querySelector("#productPrice").textContent =
    `$${Number(product.FinalPrice).toFixed(2)}`;
  const suggestedRetailPrice = Number(product.SuggestedRetailPrice);
  const finalPrice = Number(product.FinalPrice);
  const discountAmount =
    Number.isFinite(suggestedRetailPrice) &&
    Number.isFinite(finalPrice) &&
    suggestedRetailPrice > finalPrice
      ? suggestedRetailPrice - finalPrice
      : null;
  const discountElement = document.querySelector("#productDiscount");
  const originalPriceElement = document.querySelector("#productOriginalPrice");
  discountElement.classList.toggle("hide", discountAmount === null);
  originalPriceElement.classList.toggle("hide", discountAmount === null);
  if (discountAmount !== null) {
    discountElement.textContent = `Save $${discountAmount.toFixed(2)}`;
    originalPriceElement.innerHTML =
      `Was <del>$${suggestedRetailPrice.toFixed(2)}</del>`;
  } else {
    discountElement.textContent = "";
    originalPriceElement.textContent = "";
  }
  document.querySelector("#productColor").textContent =
    product.Colors?.[0]?.ColorName || "";
  document.querySelector("#productDesc").innerHTML =
    product.DescriptionHtmlSimple || "";

  document.querySelector("#add-to-Cart").dataset.id = product.Id;
  document.title = `Sleep Outside | ${product.Name}`;
}

function animateCart() {
  const cartIcon = document.querySelector(".cart");
  
  cartIcon.classList.remove("bounce");
  void cartIcon.offsetWidth;
  cartIcon.classList.add("bounce");
}
