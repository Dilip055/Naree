import React, { useContext } from "react";
import { ProductContext } from "../../CartContext/ProductContext";
import { Link } from "react-router"; // ✅ Fixed import
import { AiOutlineEdit, AiOutlineDelete } from "react-icons/ai";
import styles from "./ViewProduct.module.css";

const ViewProducts = () => {
  const { products, deleteProduct, loading } = useContext(ProductContext);

  if (loading) return <p>Loading products...</p>;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Product List</h2>
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Price</th>
              <th>Discount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>
                  <img className={styles.image} src={product.image} alt={product.title} />
                </td>
                <td>{product.title}</td>
                <td>₹{product.price}</td>
                <td>{product.discount ? `${product.discount}%` : "No Discount"}</td>
                <td className={styles.actions}>
                  {/* ✅ Navigate to edit page with product data */}
                  <Link to={`/admin/edit-product/${product._id}`} state={{ product }} className={styles.editButton}>
                    <AiOutlineEdit size={20} />
                  </Link>
                  <button onClick={() => deleteProduct(product._id)} className={styles.deleteButton}>
                    <AiOutlineDelete size={20} />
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

export default ViewProducts;
