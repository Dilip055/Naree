import React from "react";
import styles from "./TopNavbar.module.css";
import logo from "/src/assets/Logo/logo.png"; // Ensure the logo image is placed in the assets folder
import { Button } from "react-bootstrap";

const TopNavbar = () => {
  return (
    <>
    <div className={styles.topNavbar}>
      <div className={styles.logoContainer}>
        <img src={logo} alt="Brand Logo" className={styles.logo} />
      </div>
      
    </div>
    <div className={styles.LogoutBtn}>
     <div className={styles.logoutText}>
      <h3>Admin DashBoard</h3>
     </div>
        <Button className={styles.btnlogout}>Logout</Button>
      </div>
      </>
  );
};

export default TopNavbar;
