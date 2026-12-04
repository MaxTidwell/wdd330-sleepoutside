import ProductData from "./ProductData.mjs";
import { getParam, loadHeaderFooter } from "./utils.mjs";
import ProductDetails from "./ProductDetails.mjs";

loadHeaderFooter();

const productID = getParam("product");
const category = getParam("category") || "tents";

const product = new ProductDetails(productID, new ProductData(category));
product.init();
