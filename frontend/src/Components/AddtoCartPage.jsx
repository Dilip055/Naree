import React, { useEffect } from "react";

import { BsTrash } from "react-icons/bs";
import { Navigate } from "react-router";
import { useAddToCart } from "./CartContext/CartContext";

const AddtoCartPage = () => {
  const { cart, increaseQty, decreaseQty, removeFromCart, emptyCart, total, shippingCharge, calculateTotal } = useAddToCart();

    useEffect(() => {
        calculateTotal();
    }, [cart]);

  return (
    <div className="cart-page">
      <h2>🛒 Shopping Cart</h2>
      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td className="cart-product">
                    <img src={item.image} alt={item.title} />
                    <span>{item.title}</span>
                  </td>
                  <td>&#8377;{item.price.toFixed(2)}</td>
                  <td>
                    <button className="qty-btn" onClick={() => decreaseQty(item.id)}>-</button>
                    <input type="text" readOnly value={item.qty} style={{ width: "30px", textAlign: "center" }} />
                    <button className="qty-btn" onClick={() => increaseQty(item.id)}>+</button>
                  </td>
                  <td>&#8377;{(item.price * item.qty).toFixed(2)}</td>
                  <td>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                      <BsTrash size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Total & Checkout */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <p><strong>Subtotal:</strong> &#8377;{total.toFixed(2)}</p>
            <p><strong>Shipping:</strong> {total > 0 && total < 400 ? `₹${shippingCharge.toFixed(2)}` : "₹0.00"}</p>
            <hr />

            <h4><strong>Total:</strong> &#8377;{(total + shippingCharge).toFixed(2)}</h4>
            <button className="proceed-btn" onClick={() => Navigate('/checkout')}>Proceed to Checkout</button>
            <button className="empty-cart-btn" onClick={() => emptyCart()}>Empty Cart</button>
          </div>
        </>
      )}
    </div>
  );
};

export default AddtoCartPage;
