import product from "../product.js";

function Description() {
    return (
        <p className="product-description">
            {product.description}
        </p>
    );
}

export default Description;