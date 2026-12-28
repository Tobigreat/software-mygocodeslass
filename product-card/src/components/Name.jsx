import product from "../product.js";

function Name() {
    return (
        <h2 className="product-name">
            {product.name}
        </h2>
    );
}

export default Name;