import React, { useState } from "react";
import styles from "./Shop.module.css";
import Products from "../ProductCard/Products";

const Shop = () => {
  const [filters, setFilters] = useState({
    fabric: "",
    price: "",
    discount: "",
  });

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.shopContainer}>
      {/* Sidebar */}
      <div className={styles.shopSidebar}>
        <h2>Filters</h2>

        {/* Fabric Filter */}
        <div className={styles.filterGroup}>
          <label>Fabric:</label>
          <select name="fabric" onChange={handleFilterChange}>
            <option value="">All</option>
            <option value="Banarasi Katan Silk">Banarasi Katan Silk</option>
            <option value="Pure Banarasi Organza Silk">Pure Banarasi Organza Silk</option>
            <option value="Crushed Tissue Silk">Crushed Tissue Silk</option>
            <option value="Khaddi Silk">Khaddi Silk</option>
            <option value="Pure Organza Silk">Pure Organza Silk</option>
          </select>
        </div>

        {/* Price Filter */}
        <div className={styles.filterGroup}>
          <label>Price Range:</label>
          <select name="price" onChange={handleFilterChange}>
            <option value="">All</option>
            <option value="0-10000">₹0 - ₹10,000</option>
            <option value="10000-20000">₹10,000 - ₹20,000</option>
            <option value="20000-30000">₹20,000 - ₹30,000</option>
          </select>
        </div>

        {/* Discount Filter */}
        <div className={styles.filterGroup}>
          <label>Discount:</label>
          <select name="discount" onChange={handleFilterChange}>
            <option value="">All</option>
            <option value="10">10% or more</option>
            <option value="20">20% or more</option>
            <option value="30">30% or more</option>
          </select>
        </div>
      </div>

      {/* Product Display */}
      <div className={styles.shopBody}>
        <Products filters={filters} />
      </div>
    </div>
  );
};

export default Shop;
