import {
    alertMessage,
    getLocalStorage,
    removeAllAlerts,
    setLocalStorage,
} from "./utils.mjs";
import ExternalServices from "./ExternalServices.mjs";

const services = new ExternalServices();

function formDataToJSON(formElement) {
    const formData = new FormData(formElement);
    const convertedJSON = {};
    formData.forEach((value, key) => {
        convertedJSON[key] = value;
    });
    return convertedJSON;
}

function packageItems(items) {
    return items.map((item) => ({
        id: item.Id,
        name: item.Name,
        price: Number(item.FinalPrice),
        quantity: item.quantity || 1,
    }));
}

export default class CheckoutProcess {
    constructor(key, outputSelector) {
        this.key = key;
        this.outputSelector = outputSelector;
        this.list = [];
        this.itemTotal = 0;
        this.shipping = 0;
        this.tax = 0;
        this.orderTotal = 0;
    }

    init() {
        const storedItems = getLocalStorage(this.key);
        this.list = Array.isArray(storedItems) ? storedItems : [];
        this.calculateItemSubTotal();
    }

    calculateItemSubTotal() {
        const summaryElement = document.querySelector(
            this.outputSelector + " #cartTotal"
        );
        const itemNumElement = document.querySelector(
            this.outputSelector + " #num-items"
        );
        // changing to account for multiple quantities
        const totalItems = this.list.reduce(
            (sum, item) => sum + (item.quantity || 1),
            0,
        );
        itemNumElement.innerText = totalItems;

        const itemTotalCents = this.list.reduce(
            (sum, item) =>
                sum +
                Math.round(Number(item.FinalPrice) * 100) *
                    (item.quantity || 1),
            0,
        );
        this.itemTotal = itemTotalCents / 100;
        summaryElement.innerText = `$${this.itemTotal.toFixed(2)}`;
    }

    calculateOrderTotal() {
        const totalItems = this.list.reduce(
            (sum, item) => sum + (item.quantity || 1),
            0,
        );
        this.tax = Math.round(this.itemTotal * 0.06 * 100) / 100;
        this.shipping = totalItems ? 10 + (totalItems - 1) * 2 : 0;
        this.orderTotal = this.itemTotal + this.tax + this.shipping;

        this.displayOrderTotals();
    }

    displayOrderTotals() {
        const tax = document.querySelector(`${this.outputSelector} #tax`);
        const shipping = document.querySelector(`${this.outputSelector} #shipping`);
        const orderTotal = document.querySelector(`${this.outputSelector} #orderTotal`);
        
        tax.innerText = `$${this.tax.toFixed(2)}`;
        shipping.innerText = `$${this.shipping.toFixed(2)}`;
        orderTotal.innerText = `$${this.orderTotal.toFixed(2)}`;
    }

    async checkout(formElement) {
        const order = formDataToJSON(formElement);

        order.orderDate = new Date().toISOString();
        order.orderTotal = this.orderTotal.toFixed(2);
        order.tax = this.tax.toFixed(2);
        order.shipping = this.shipping;
        order.items = packageItems(this.list);
        
        try{
            await services.checkout(order);
            setLocalStorage(this.key, []);
            window.location.assign("./success.html");
        } catch (error) {
            removeAllAlerts();

            const details = error?.message;
            const message =
                typeof details === "string"
                    ? details
                    : details
                        ? JSON.stringify(details)
                        : "Unable to place order.";

            alertMessage(message);
        }
    }
}