import { getLocalStorage, renderListWithTemplate } from "./utils.mjs";

function cartItemTemplate(item) {
  const image = item.Images?.PrimaryLarge || item.Images?.PrimaryMedium || item.Image;

  return `<li class="cart-card divider">
    <a href="#" class="cart-card__image">
      <img src="${image}" alt="${item.Name}" />
    </a>
    <a href="#">
      <h2 class="card__name">${item.Name}</h2>
    </a>
    <p class="cart-card__color">${item.Colors?.[0]?.ColorName ?? ""}</p>
    <p class="cart-card__quantity">${item.quantity ?? 1}</p>
    <p class="cart-card__price">$${item.FinalPrice}</p>
  </li>`;
}

export default class ShoppingCart {
  constructor(key, listElement) {
    this.key = key;
    this.listElement = listElement;
  }

  init() {
    const items = getLocalStorage(this.key) ?? [];
    this.renderList(items);
  }

  renderList(items) {
    renderListWithTemplate(
      cartItemTemplate,
      this.listElement,
      items,
      "beforeend",
      true,
    );
  }
}
