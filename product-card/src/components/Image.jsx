import product from "../product.js";

function Image() {
    return (
        <img
            src={product.image}
            alt={product.name}
            className="card-img-top product-image"
        />
    );
}

export default Image;

