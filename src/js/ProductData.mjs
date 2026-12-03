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
    this.path = `../json/${category}.json`;
  }

  async getData(category = this.category) {
    if (category === "hammocks") {
      const response = await fetch(`${baseURL}products/search/${category}`);
      const data = await convertToJson(response);
      return data.Result;
    }

    const response = await fetch(`../json/${category}.json`);
    const data = await convertToJson(response);
    return Array.isArray(data) ? data : data.Result;
  }

  async findProductById(id) {
    if (this.category === "hammocks") {
      const response = await fetch(`${baseURL}product/${id}`);
      const data = await convertToJson(response);
      return data.Result;
    }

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
