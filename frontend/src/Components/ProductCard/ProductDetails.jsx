import React, { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router";
import { useAddToCart } from "../CartContext/CartContext";
import styles from "./ProductDetails.module.css";

const ProductDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state?.data; // Ensure data is available

  const { ADD_TO_CART, toggleWishlist } = useAddToCart();
  const [mainImage, setMainImage] = useState(data?.images[0]);

  // Function to check authentication and redirect
  const handleBuyNow = () => {
    const authToken = localStorage.getItem("authToken"); // Check login

    if (!authToken) {
      navigate("/login"); // Redirect to login if not authenticated
    } else {
      navigate("/checkout", { state: { product: data } }); // Redirect to checkout with product details
    }
  };

  return (
    <div className={styles.productmain}>
      <div className={styles.productContainer}>
        <div className={styles.imageSection}>
          <div className={styles.thumbnailContainer}>
            {data?.images.map((img, index) => (
              <img 
                key={index} 
                src={img} 
                alt={`Thumbnail ${index}`} 
                className={`${styles.thumbnail} ${mainImage === img ? styles.activeThumbnail : ""}`}
                onClick={() => setMainImage(img)} 
              />
            ))}
          </div>
          <img src={data?.image} alt={data?.title} className={styles.mainImage} />
        </div>

        <div className={styles.detailsSection}>
          <h1 className={styles.productTitle}>{data?.title}</h1>
          <p className={styles.productPrice}>
            <span className={styles.originalPrice}>₹{data?.oldPrice}</span>
            <span className={styles.discountedPrice}> ₹{data?.price}</span>
          </p>
          <span className={styles.discount}>{data?.discount}% OFF</span>
          <span>{data?.rating} (Reviews)</span>

          <div className={styles.specifications}>
            <h5>Specifications:</h5>
            <p>Fabric: {data?.fabric}</p>
            <p>Saree: {data?.sareeLength}</p>
            <p>Wash Care: {data?.washCare}</p>
          </div>

          <div className={styles.note}>
            <h5>Note:</h5>
            <p>Delivery within 5-7 business days. For urgent delivery, please contact us.</p>
          </div>

          <div className={styles.quantitySection}>
            <button className={styles.addToCart} onClick={() => ADD_TO_CART(data)}>Add to Cart</button>
            <button className={styles.buyNow} onClick={handleBuyNow}>Buy Now</button>
            <button className={styles.wishlist} onClick={() => toggleWishlist(data)}>Add to Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
