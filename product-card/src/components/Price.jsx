import product from "../product.js";

function Price() {
    return (
        <p className="product-price">
            ₦{product.price.toLocaleString("en-NG")}
        </p>
    );
}

export default Price;