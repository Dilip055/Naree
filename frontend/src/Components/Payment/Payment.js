import React from "react";
import { useLocation, useNavigate } from "react-router";
import styles from "./Payment.module.css";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product; // Get product data
  const userDetails = JSON.parse(localStorage.getItem("userDetails")); // Get stored user details

  // Simulate payment success
  const handlePayment = () => {
    alert("Payment Successful! Your order is placed.");
    localStorage.removeItem("userDetails"); // Clear user details after order
    navigate("/"); // Redirect to home or order success page
  };

  return (
    <div className={styles.paymentContainer}>
      <h2>Payment</h2>
      <p><strong>Name:</strong> {userDetails.name}</p>
      <p><strong>Address:</strong> {userDetails.address}</p>
      <p><strong>Mobile:</strong> {userDetails.mobile}</p>
      <h3>Pay ₹{product?.price}</h3>
      <button className={styles.payNowBtn} onClick={handlePayment}>Pay Now</button>
    </div>
  );
};

export default Payment;
