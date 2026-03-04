import "./style.css";

function EveryProduct({ image, title, onAddToCart }) {
    return (
        <article className="product-card">
            <img className="product-card__image" src={image} alt={title} />
            <div className="product-card__content">
                <h2 className="product-card__title">{title}</h2>
                <button
                    className="product-card__button"
                    type="button"
                    onClick={onAddToCart}
                >
                    Добавить в корзину
                </button>
            </div>
        </article>
    );
}

export default EveryProduct;
