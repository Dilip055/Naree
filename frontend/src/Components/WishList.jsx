import React from "react";

import { BsTrash, BsCartPlus } from "react-icons/bs";
import { useAddToCart } from "./CartContext/CartContext";

const WishList = () => {
  const { wishlist, toggleWishlist, ADD_TO_CART } = useAddToCart();

  return (
    <div className="wishlist-page">
      <h2>❤️ My Wishlist</h2>
      {wishlist.length === 0 ? (
        <p className="empty-wishlist">Your wishlist is empty.</p>
      ) : (
        <table className="wishlist-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {wishlist.map((item) => (
              <tr key={item.id}>
                <td className="wishlist-product">
                  <img src={item.image} alt={item.title} />
                  <span>{item.title}</span>
                </td>
                <td>&#8377;{item.price.toFixed(2)}</td>
                <td>
                  {/* Move to Cart Button */}
                  <button className="move-to-cart-btn" onClick={() => {
                    ADD_TO_CART(item);
                    toggleWishlist(item); // Remove from wishlist after adding to cart
                  }}>
                    <BsCartPlus size={20} /> Add to Cart
                  </button>
                  {/* Remove from Wishlist Button */}
                  <button className="remove-btn" onClick={() => toggleWishlist(item)}>
                    <BsTrash size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default WishList;
