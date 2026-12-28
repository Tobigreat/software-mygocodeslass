import Name from "./components/Name.jsx";
import Price from "./components/Price.jsx";
import Description from "./components/Description.jsx";
import Image from "./components/Image.jsx";

import "./App.css";

function App() {
    return (
        <main className="container-fluid product-page">

            <div className="card product-card shadow-lg">

                <div className="image-container">

                    <span className="badge product-badge">
                        PREMIUM COLLECTION
                    </span>

                    <Image />

                </div>

                <div className="card-body">

                    <p className="product-category">
                        AUDIO & TECHNOLOGY
                    </p>

                    <Name />

                    <div className="product-rating">
                        <span className="stars">★★★★★</span>
                        <span className="rating-text">
                            Premium sound
                        </span>
                    </div>

                    <Price />

                    <Description />

                    <button
                        type="button"
                        className="btn btn-dark w-100 cart-button"
                        onClick={() => alert("Product added to cart!")}
                    >
                        <i className="bi bi-cart3 me-2"></i>
                        Add to Cart
                    </button>

                    <div className="quality-info">
                        <i className="bi bi-shield-check me-2"></i>
                        Quality guaranteed
                    </div>

                </div>

            </div>

        </main>
    );
}

export default App;