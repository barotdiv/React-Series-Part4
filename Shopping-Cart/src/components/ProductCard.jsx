import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
    const { cartItems, setCartItems } = useContext(CartContext);

    const addToCart = () => {
        const existingItem = cartItems.find((item) => item.id === product.id);
        if (existingItem) {
            setCartItems(
                cartItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: (item.quantity || 1) + 1 }
                        : item
                )
            );
        } else {
            setCartItems([...cartItems, { ...product, quantity: 1 }]);
        }
    };
    return (
        <div>
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button onClick={addToCart}>Add To Cart</button>
        </div>
    );
}

export default ProductCard;