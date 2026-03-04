import EveryProduct from "../EveryProduct/EveryProduct";
import "./style.css";

function ListProduct({ products, onAddToCart }) {
    return (
        <section className="product-section">
            <div className="product-grid">
                {products.map((product) => (
                    <EveryProduct
                        key={product.id}
                        image={product.image}
                        title={product.title}
                        onAddToCart={() => onAddToCart(product)}
                    />
                ))}
            </div>
        </section>
    );
}

export default ListProduct;
