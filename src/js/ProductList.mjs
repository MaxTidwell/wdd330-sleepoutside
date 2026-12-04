import { renderListWithTemplate } from "./utils.mjs";

function productCardTemplate(product, category) {
    const finalPrice = Number(product.FinalPrice);
    const suggestedRetailPrice = Number(product.SuggestedRetailPrice);
    const discountAmount =
        Number.isFinite(finalPrice) &&
        Number.isFinite(suggestedRetailPrice) &&
        finalPrice < suggestedRetailPrice
            ? suggestedRetailPrice - finalPrice
            : null;

    return `
    <li class="product-card">
      ${discountAmount !== null ? `<span class="product-card__discount">Save $${discountAmount.toFixed(2)}</span>` : ""}
      <a href="../product_pages/?product=${encodeURIComponent(product.Id)}&category=${encodeURIComponent(category)}">
        <img src="${product.Images?.PrimaryMedium || product.Image}" alt="${product.Name}">
        <h3>${product.Brand.Name}</h3>
        <p>${product.NameWithoutBrand}</p>
        ${discountAmount !== null ? `<p class="product-card__original-price">Was <del>$${suggestedRetailPrice.toFixed(2)}</del></p>` : ""}
        <p class="product-card__price">$${finalPrice.toFixed(2)}</p>
      </a>
    </li>
    `;
}


export default class ProductList{
    constructor(category, dataSource, listElement) {
        this.category = category;
        this.dataSource = dataSource;
        this.listElement = listElement;
    }

    async init() {
        const list = await this.dataSource.getData(this.category);
        this.renderList(list);
        const categoryTitle = this.category
            .split("-")
            .map((word) => word[0].toUpperCase() + word.slice(1))
            .join(" ");

        document.querySelector(".title").textContent = categoryTitle;
    }

    renderList(list) {
        renderListWithTemplate(
          (product) => productCardTemplate(product, this.category),
          this.listElement,
          list,
          "afterbegin",
          true,
        );
    }
}