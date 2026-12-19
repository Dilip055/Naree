import React from "react";
import { Link } from "react-router";
import styles from "./Sidebar.module.css";

const Sidebar = () => {
  return (
    <div className={styles.sidebar}>
      <h2>Admin Panel</h2>
      <ul>
        <li>
          <Link to="/admin/add-product">➕ Add Product</Link>
        </li>
        <li>
          <Link to="/admin/view-products">📦 View Products</Link>
        </li>
        <li>
          <Link to="/admin/orders">📜 Orders</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
