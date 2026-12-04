const baseURL = import.meta.env.VITE_SERVER_URL

function convertToJson(res) {
  if (res.ok) {
    return res.json();
  } else {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }
}

export default class ProductData {
  constructor(category) {
    this.category = category;
  }

  async getData(category = this.category) {
    const response = await fetch(`../json/${category}.json`);
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async findProductById(id) {
    const products = await this.getData();
    const product = products.find(
      (item) => item.Id.toLowerCase() === id.toLowerCase(),
    );

    if (!product) {
      throw new Error(`Product "${id}" was not found in ${this.category}.`);
    }

    return product;
  }
}
