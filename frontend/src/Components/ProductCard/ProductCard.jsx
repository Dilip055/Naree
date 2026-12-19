import React from "react";
import PropTypes from "prop-types";
import { IoHeartOutline } from "react-icons/io5";
import { useNavigate } from "react-router";
import { useAddToCart } from "../CartContext/CartContext";
import styles from "./ProductCard.module.css";
import { CgEye } from "react-icons/cg";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { ADD_TO_CART, toggleWishlist, wishlist } = useAddToCart();
  const isInWishlist = wishlist.some((item) => item._id === product._id); // Ensure ID consistency

  return (
    <div className={styles.card}>
      {/* Image Container */}
      <div className={styles.imageContainer}>
        {product.isNew && <span className="newBadge">NEW</span>}
        <img className={styles.image} src={product.image} alt={product.title} />
        <button className={styles.wishlist} onClick={() => toggleWishlist(product)}>
          <IoHeartOutline size={24} color={isInWishlist ? "red" : "black"} />
        </button>
        {product.discount && <span className={styles.discountBadge}>{product.discount}% OFF</span>}
      </div>

      {/* Product Details */}
      <div className={styles.content}>
        <h2 className={styles.title}>{product.title}</h2>

        {/* Price Section */}
        <div className={styles.priceContainer}>
          {product.oldPrice && <span className={styles.oldPrice}>₹{product.oldPrice}</span>}
          <span className={styles.newPrice}>₹{product.price}</span>
        </div>

        {/* Buttons */}
        <div className={styles.buttons}>
          <button className={styles.viewBtn} onClick={() => navigate(`/product/${product._id}`, { state: { data: product } })}>
            <CgEye size={24} color="#ccc" />
          </button>
          <button className={styles.addToCartBtn} onClick={() => ADD_TO_CART(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

// ✅ PropTypes Validation
ProductCard.propTypes = {
  product: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    oldPrice: PropTypes.number,
    discount: PropTypes.number,
    isNew: PropTypes.bool,
  }).isRequired,
};

export default ProductCard;
