import "./style.css";

function Cart({ cartItems }) {
    return (
        <section className="cart">
            <div className="cart__header">
                <p className="cart__subtitle">Корзина</p>
                <h2>Добавленные товары</h2>
            </div>

            {cartItems.length === 0 ? (
                <p className="cart__empty">Пока корзина пустая.</p>
            ) : (
                <ul className="cart__list">
                    {cartItems.map((item, index) => (
                        <li className="cart__item" key={`${item.id}-${index}`}>
                            <img
                                className="cart__image"
                                src={item.image}
                                alt={item.title}
                            />
                            <span>{item.title}</span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default Cart;
