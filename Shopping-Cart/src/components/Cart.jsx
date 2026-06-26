import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
    const { cartItems, setCartItems } = useContext(CartContext);
    const removeItem = (index) => {
        const updatedCart = cartItems.filter((_, i) => i !== index);
        setCartItems(updatedCart);
    }
    const increaseQuantity = (index) => {
        const updatedCart = [...cartItems];
        updatedCart[index].quantity += 1;
        setCartItems(updatedCart);
    }
    const decreaseQuantity = (index) => {
        const updatedCart = [...cartItems];
        if (updatedCart[index].quantity > 1) {
            updatedCart[index].quantity -= 1;
        }
        setCartItems(updatedCart);
    }
    const total = cartItems.reduce(
        (acc, item) => acc + item.price * item.quantity, 0
    );


    return (
        <div>
            <h2>Cart</h2>
            {cartItems.length === 0 ? (
                <h3>Your cart is empty</h3>
            ) : (
                <>
                    {cartItems.map((item, index) => (
                        <div
                            key={index}
                            style={{
                                border: "1px solid black",
                                padding: "10px",
                                margin: "10px",
                            }}
                        >
                            <h3>{item.name}</h3>
                            <p>₹{item.price}</p>
                            <div>
                                <button onClick={() => decreaseQuantity(index)}>-</button>
                                <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                                <button onClick={() => increaseQuantity(index)}>+</button>
                            </div>
                            <p>Subtotal: ₹{item.price * item.quantity}</p>
                            <button onClick={() => removeItem(index)}>Remove</button>
                        </div>
                    ))}
                    <h2>Total: ₹{total}</h2>
                </>
            )}
        </div>
    );
};

export default Cart;