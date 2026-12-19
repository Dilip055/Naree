import React, { createContext, useContext, useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';

const AddToCart = createContext();

const CartContext = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);
    const [shippingCharge, setShippingCharge] = useState(50);
    const [wishlist, setWishlist] = useState([]);
   
    const navigate = useNavigate();

    const ADD_TO_CART = (product) => {
        setCart((prevCart) => {
            const itemIndex = prevCart.findIndex((item) => item.id === product.id);
            if (itemIndex === -1) {
                toast.success(`${product.title} added to cart`);
                return [...prevCart, { ...product, qty: 1 }];
            } else {
                toast.error(`${product.title} already in cart`);
                return prevCart;
            }
        });
    };

    const increaseQty = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id ? { ...item, qty: item.qty + 1 } : item
            )
        );
    };

    const decreaseQty = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
            )
        );
    };

    const removeFromCart = (id) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
        toast.success(`Item removed from cart`);
    };

    const emptyCart = () => {
        setCart([]);
        setTotal(0);
        toast.success('Cart is empty');
        navigate('/');
    };
    
    const calculateTotal = () => {
        let total = 0;
        cart.forEach(item => {
            total += item.price * item.qty;
        });
        setTotal(total);
    };
    const toggleWishlist = (product) => {
        setWishlist((prevWishlist) => {
            const exists = prevWishlist.find((item) => item.id === product.id);
            if (exists) {
                toast.info(`${product.title} removed from wishlist`);
                return prevWishlist.filter((item) => item.id !== product.id);
            } else {
                toast.success(`${product.title} added to wishlist`);
                return [...prevWishlist, product];
            }
        });
    };

    return (
        <AddToCart.Provider value={{ cart, ADD_TO_CART, increaseQty, decreaseQty, removeFromCart, emptyCart, total, shippingCharge, calculateTotal, wishlist, toggleWishlist }}>
            {children}
        </AddToCart.Provider>
    );
};

export default CartContext;
export const useAddToCart = () => useContext(AddToCart);
