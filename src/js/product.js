import ExternalServices from "./ExternalServices.mjs";
import { getParam, loadHeaderFooter } from "./utils.mjs";
import ProductDetails from "./ProductDetails.mjs";

loadHeaderFooter();

const productID = getParam("product");
const product = new ProductDetails(productID, new ExternalServices());

product.init();
