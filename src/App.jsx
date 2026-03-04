import { useState } from "react";
import shrekBackground from "../Shrek.webp";
import "./App.css";
import ListProduct from "./assets/components/ListProduct/ListProduct";
import Cart from "./assets/components/Cart/Cart";

const products = [
    {
        id: 1,
        title: "Телефон",
        image: shrekBackground,
    },
    {
        id: 2,
        title: "Ноутбук",
        image: shrekBackground,
    },
    {
        id: 3,
        title: "Наушники",
        image: shrekBackground,
    },
    {
        id: 4,
        title: "Часы",
        image: shrekBackground,
    },
];

function App() {
    const [cart, setCart] = useState([]);

    const handleAddToCart = (product) => {
        setCart((currentCart) => [...currentCart, product]);
    };

    return (
        <main className="shop-page">
            <section className="shop-header">
                <p className="shop-subtitle">Интернет-магазин</p>
                <h1>Каталог товаров</h1>
                <p className="shop-description">
                    Выберите товар и добавьте его в корзину.
                </p>
            </section>

            <ListProduct products={products} onAddToCart={handleAddToCart} />
            <Cart cartItems={cart} />
        </main>
    );
}

export default App;
