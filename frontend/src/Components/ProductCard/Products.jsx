import React, { useContext, useState } from "react";
import ReactPaginate from "react-paginate";
import styles from "./Products.module.css";
import ProductCard from "./ProductCard";
import { ProductContext } from "../CartContext/ProductContext";

const Products = ({ filters }) => {
  const { products: contextProducts } = useContext(ProductContext);
  const products = Array.isArray(contextProducts) ? contextProducts : [];
  
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 8;

  // Filtering Logic
  const filteredProducts = products.filter((product) => {
    const priceRange = filters.price ? filters.price.split("-").map(Number) : [];
    
    return (
      (filters.fabric === "" || product.fabric === filters.fabric) &&
      (filters.price === "" || 
        (priceRange.length === 2 && product.price >= priceRange[0] && product.price <= priceRange[1]))
    );
  });

  // Pagination Logic
  const startIndex = currentPage * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  // Handle page change
  const handlePageChange = ({ selected }) => {
    setCurrentPage(selected);
  };

  return (
    <div className={styles.cardShop}>
      <div className={styles.productGrid}>
        {paginatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <ReactPaginate
          previousLabel={"← Prev"}
          nextLabel={"Next →"}
          breakLabel={"..."}
          pageCount={Math.ceil(filteredProducts.length / itemsPerPage)}
          onPageChange={handlePageChange}
          containerClassName={styles.pagination}
          activeClassName={styles.active}
        />
      </div>
    </div>
  );
};

export default Products;
