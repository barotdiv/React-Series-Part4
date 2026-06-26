import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
    const { cartItems } = useContext(CartContext);
    return (
        <nav>
            <h2>Shopping Cart</h2>
            <h3>Cart Items: {cartItems.length}</h3>
        </nav>
    );
}

export default Navbar;