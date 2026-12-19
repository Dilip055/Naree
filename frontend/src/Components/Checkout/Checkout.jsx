import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import styles from "./Checkout.module.css";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product; // Get product data

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    mobile: "",
  });

  // Handle form change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleProceedToPayment = (e) => {
    e.preventDefault();
    localStorage.setItem("userDetails", JSON.stringify(formData)); // Store user details for payment page
    navigate("/payment", { state: { product } }); // Redirect to payment
  };

  // Prevent Back Button
  useEffect(() => {
    window.history.pushState(null, "", window.location.href);
    const handleBackButton = () => {
      window.history.pushState(null, "", window.location.href);
    };
    window.addEventListener("popstate", handleBackButton);

    return () => {
      window.removeEventListener("popstate", handleBackButton);
    };
  }, []);
  return (
    <div className={styles.checkoutContainer}>
      <h2>Checkout</h2>
      <form onSubmit={handleProceedToPayment}>
        <label>
          Name:
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </label>
        <label>
          Address:
          <textarea name="address" value={formData.address} onChange={handleChange} required></textarea>
        </label>
        <label>
          Mobile No:
          <input type="text" name="mobile" value={formData.mobile} onChange={handleChange} required />
        </label>
        <button type="submit" className={styles.proceedBtn}>Proceed to Payment</button>
      </form>
    </div>
  );
};

export default Checkout;
